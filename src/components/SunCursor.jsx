import React, { useEffect, useState, useRef } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

export default function SunCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [cursorText, setCursorText] = useState('');
  const [isMobile, setIsMobile] = useState(false);
  
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  // Spring configurations for smooth lag/inertia
  const trailX = useSpring(cursorX, { stiffness: 120, damping: 24 });
  const trailY = useSpring(cursorY, { stiffness: 120, damping: 24 });

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth <= 1024;
      setIsMobile(mobile);
      if (mobile) {
        document.body.style.cursor = 'unset';
      } else {
        document.body.style.cursor = 'none';
      }
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const updateMousePosition = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      const interactive = target.closest('a, button, [role="button"], [data-cursor]');
      
      if (interactive) {
        setIsHovering(true);
        const text = interactive.getAttribute('data-cursor');
        setCursorText(text || '');
      } else {
        setIsHovering(false);
        setCursorText('');
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    
    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isVisible, cursorX, cursorY, isMobile]);

  // Adjust cursor sizes based on hovering state
  const size = isHovering ? (cursorText ? 80 : 54) : 10;
  const trailSize = isHovering ? (cursorText ? 90 : 64) : 40;

  if (typeof window === 'undefined' || isMobile) return null;

  return (
    <>
      {/* Outer spring-smooth trail with mix-blend mode */}
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          pointerEvents: 'none',
          zIndex: 9999998,
          width: `${trailSize}px`,
          height: `${trailSize}px`,
          borderRadius: '50%',
          border: isHovering 
            ? 'none' 
            : '1px solid rgba(0, 230, 118, 0.45)',
          background: isHovering 
            ? 'rgba(255, 255, 255, 1)' 
            : 'transparent',
          mixBlendMode: isHovering ? 'difference' : 'normal',
          x: trailX,
          y: trailY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: isVisible ? 1 : 0,
          transition: 'width 0.3s cubic-bezier(0.16, 1, 0.3, 1), height 0.3s cubic-bezier(0.16, 1, 0.3, 1), background 0.3s, border 0.3s, opacity 0.3s',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Render text inside trail when hovering with data-cursor */}
        {isHovering && cursorText && (
          <motion.span
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{
              color: '#000000',
              fontSize: '9px',
              fontFamily: 'monospace',
              fontWeight: 800,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
            }}
          >
            {cursorText}
          </motion.span>
        )}
      </motion.div>

      {/* Core cursor - tight alignment */}
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          pointerEvents: 'none',
          zIndex: 9999999,
          width: `${size}px`,
          height: `${size}px`,
          borderRadius: '50%',
          background: isHovering 
            ? 'transparent' 
            : '#00e676',
          boxShadow: isHovering
            ? 'none'
            : '0 0 10px rgba(0, 230, 118, 0.8), 0 0 20px rgba(0, 230, 118, 0.4)',
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: isVisible ? 1 : 0,
          transition: 'width 0.2s, height 0.2s, background 0.2s, opacity 0.2s',
        }}
      />
    </>
  );
}
