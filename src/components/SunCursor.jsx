import React, { useEffect, useState, useRef } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

export default function SunCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const trailX = useSpring(cursorX, { stiffness: 100, damping: 20 });
  const trailY = useSpring(cursorY, { stiffness: 100, damping: 20 });

  useEffect(() => {
    const updateMousePosition = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.style?.cursor === 'pointer'
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [isVisible, cursorX, cursorY]);

  const size = isHovering ? 60 : 32;
  const trailSize = isHovering ? 80 : 48;

  return (
    <>
      {/* Trail (follows with spring delay) */}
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
          border: '1px solid rgba(0, 230, 118, 0.25)',
          x: trailX,
          y: trailY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: isVisible ? 1 : 0,
          transition: 'width 0.3s ease, height 0.3s ease',
        }}
      />

      {/* Core cursor */}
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
            ? 'radial-gradient(circle, rgba(0, 230, 118, 0.3) 0%, rgba(0, 230, 118, 0.05) 60%, transparent 100%)'
            : 'radial-gradient(circle, rgba(0, 230, 118, 0.6) 0%, rgba(0, 230, 118, 0.1) 50%, transparent 100%)',
          boxShadow: isHovering
            ? '0 0 30px 10px rgba(0, 230, 118, 0.15)'
            : '0 0 20px 5px rgba(0, 230, 118, 0.1)',
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: isVisible ? 1 : 0,
          transition: 'width 0.3s ease, height 0.3s ease, background 0.3s ease',
        }}
      >
        {/* Inner dot */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: isHovering ? '0px' : '4px',
          height: isHovering ? '0px' : '4px',
          borderRadius: '50%',
          background: '#00e676',
          transition: 'width 0.3s ease, height 0.3s ease',
        }} />
      </motion.div>
    </>
  );
}
