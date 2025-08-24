import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { motion, useTransform, useViewportScroll } from 'framer-motion';

const ParallaxContainer = styled(motion.div)`
  position: relative;
  overflow: hidden;
  will-change: transform;
`;

const ParallaxContent = styled(motion.div)`
  position: relative;
  z-index: 2;
`;

const ParallaxBackground = styled(motion.div)`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1;
  will-change: transform;
`;

const ParallaxSection = ({ 
  children, 
  speed = 0.5, 
  direction = 'up',
  background,
  className = '',
  style = {},
  ...props 
}) => {
  const [elementTop, setElementTop] = useState(0);
  const [elementHeight, setElementHeight] = useState(0);
  const [clientHeight, setClientHeight] = useState(0);
  const ref = React.useRef(null);
  
  const { scrollY } = useViewportScroll();

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const setValues = () => {
      setElementTop(element.offsetTop);
      setElementHeight(element.offsetHeight);
      setClientHeight(window.innerHeight);
    };

    setValues();
    window.addEventListener('resize', setValues);
    return () => window.removeEventListener('resize', setValues);
  }, []);

  // Calculate the range for the parallax effect
  const initial = elementTop - clientHeight;
  const final = elementTop + elementHeight;

  // Transform based on scroll position and speed
  const yRange = useTransform(
    scrollY,
    [initial, final],
    direction === 'up' 
      ? [elementHeight * speed, -elementHeight * speed]
      : [-elementHeight * speed, elementHeight * speed]
  );

  const opacityRange = useTransform(
    scrollY,
    [initial, initial + 200, final - 200, final],
    [0, 1, 1, 0]
  );

  return (
    <ParallaxContainer
      ref={ref}
      className={className}
      style={style}
      {...props}
    >
      {background && (
        <ParallaxBackground
          style={{
            y: yRange,
            opacity: opacityRange
          }}
        >
          {background}
        </ParallaxBackground>
      )}
      
      <ParallaxContent>
        {children}
      </ParallaxContent>
    </ParallaxContainer>
  );
};

export default ParallaxSection;