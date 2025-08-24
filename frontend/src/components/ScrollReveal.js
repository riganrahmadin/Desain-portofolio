import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const ScrollReveal = ({ 
  children, 
  direction = 'up', 
  delay = 0, 
  duration = 0.6,
  distance = 30,
  threshold = 0.1,
  triggerOnce = true,
  className = '',
  ...props 
}) => {
  const [ref, inView] = useInView({
    threshold,
    triggerOnce
  });

  const getVariants = () => {
    const variants = {
      hidden: {
        opacity: 0
      },
      visible: {
        opacity: 1,
        transition: {
          duration,
          delay,
          ease: [0.25, 0.46, 0.45, 0.94]
        }
      }
    };

    switch (direction) {
      case 'up':
        variants.hidden.y = distance;
        variants.visible.y = 0;
        break;
      case 'down':
        variants.hidden.y = -distance;
        variants.visible.y = 0;
        break;
      case 'left':
        variants.hidden.x = distance;
        variants.visible.x = 0;
        break;
      case 'right':
        variants.hidden.x = -distance;
        variants.visible.x = 0;
        break;
      case 'scale':
        variants.hidden.scale = 0.8;
        variants.visible.scale = 1;
        break;
      case 'fade':
        // Only opacity animation
        break;
      default:
        variants.hidden.y = distance;
        variants.visible.y = 0;
    }

    return variants;
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={getVariants()}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default ScrollReveal;