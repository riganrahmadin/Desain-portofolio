import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const StyledButton = styled(motion.button)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${props => props.theme.spacing.xs};
  padding: ${props => {
    switch (props.size) {
      case 'sm': return `${props.theme.spacing.xs} ${props.theme.spacing.md}`;
      case 'lg': return `${props.theme.spacing.lg} ${props.theme.spacing.xl}`;
      default: return `${props.theme.spacing.md} ${props.theme.spacing.lg}`;
    }
  }};
  border-radius: ${props => props.theme.borderRadius.md};
  font-size: ${props => {
    switch (props.size) {
      case 'sm': return props.theme.fontSizes.sm;
      case 'lg': return props.theme.fontSizes.lg;
      default: return props.theme.fontSizes.base;
    }
  }};
  font-weight: 600;
  cursor: pointer;
  border: none;
  position: relative;
  overflow: hidden;
  transition: all ${props => props.theme.transitions.fast};
  
  ${props => {
    switch (props.variant) {
      case 'primary':
        return `
          background: ${props.theme.colors.gradient.primary};
          color: white;
          box-shadow: ${props.theme.shadows.md};
          
          &:hover {
            box-shadow: ${props.theme.shadows.glow};
          }
        `;
      case 'secondary':
        return `
          background: transparent;
          color: ${props.theme.colors.text.primary};
          border: 2px solid ${props.theme.colors.primary};
          
          &:hover {
            background: ${props.theme.colors.primary};
            color: white;
          }
        `;
      case 'ghost':
        return `
          background: transparent;
          color: ${props.theme.colors.text.secondary};
          
          &:hover {
            background: rgba(99, 102, 241, 0.1);
            color: ${props.theme.colors.primary};
          }
        `;
      case 'gradient':
        return `
          background: ${props.theme.colors.gradient.secondary};
          color: white;
          box-shadow: ${props.theme.shadows.md};
          
          &:hover {
            box-shadow: ${props.theme.shadows.glow};
          }
        `;
      default:
        return `
          background: ${props.theme.colors.gradient.primary};
          color: white;
          box-shadow: ${props.theme.shadows.md};
        `;
    }
  }}
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none !important;
  }
`;

const RippleEffect = styled(motion.span)`
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.6);
  transform: scale(0);
  pointer-events: none;
`;

const AnimatedButton = ({ 
  children, 
  variant = 'primary', 
  size = 'md',
  disabled = false,
  loading = false,
  onClick,
  className = '',
  ...props 
}) => {
  const [ripples, setRipples] = React.useState([]);

  const buttonVariants = {
    hover: {
      scale: 1.02,
      y: -2,
      transition: {
        duration: 0.2,
        ease: 'easeOut'
      }
    },
    tap: {
      scale: 0.98,
      transition: {
        duration: 0.1,
        ease: 'easeInOut'
      }
    }
  };

  const handleClick = (e) => {
    if (disabled || loading) return;
    
    // Create ripple effect
    const rect = e.currentTarget.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    const newRipple = {
      x,
      y,
      size,
      id: Date.now()
    };
    
    setRipples(prev => [...prev, newRipple]);
    
    // Remove ripple after animation
    setTimeout(() => {
      setRipples(prev => prev.filter(ripple => ripple.id !== newRipple.id));
    }, 600);
    
    if (onClick) onClick(e);
  };

  return (
    <StyledButton
      variant={variant}
      size={size}
      disabled={disabled || loading}
      onClick={handleClick}
      variants={buttonVariants}
      whileHover={!disabled && !loading ? 'hover' : {}}
      whileTap={!disabled && !loading ? 'tap' : {}}
      className={className}
      {...props}
    >
      {ripples.map(ripple => (
        <RippleEffect
          key={ripple.id}
          style={{
            left: ripple.x,
            top: ripple.y,
            width: ripple.size,
            height: ripple.size
          }}
          initial={{ scale: 0, opacity: 1 }}
          animate={{ scale: 2, opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      ))}
      
      {loading ? (
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          style={{
            width: '16px',
            height: '16px',
            border: '2px solid rgba(255, 255, 255, 0.3)',
            borderTop: '2px solid white',
            borderRadius: '50%'
          }}
        />
      ) : (
        children
      )}
    </StyledButton>
  );
};

export default AnimatedButton;