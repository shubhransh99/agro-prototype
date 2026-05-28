import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Loader({ onComplete }) {
  const [isAnimating, setIsAnimating] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAnimating(false);
      setTimeout(onComplete, 600);
    }, 2800); // slightly longer loader for visual buildup
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isAnimating && (
        <motion.div
          key="loader"
          exit={{ opacity: 0, y: -40, filter: 'blur(10px)' }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: '#050a15',
            zIndex: 99999,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            overflow: 'hidden'
          }}
        >
          {/* Subtle background glow */}
          <div style={{
            position: 'absolute',
            width: '400px',
            height: '400px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(0, 230, 118, 0.08) 0%, transparent 70%)',
            pointerEvents: 'none',
            zIndex: 0
          }} />

          {/* Animated geometric SVG sprout logo */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'relative',
              zIndex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '1.5rem'
            }}
          >
            {/* Geometric seed-sprout icon */}
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Outer hexagon */}
              <motion.path
                d="M32 4L56 18V46L32 60L8 46V18L32 4Z"
                stroke="rgba(0, 230, 118, 0.2)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
              {/* Glowing Sprout Leaf 1 */}
              <motion.path
                d="M32 36C32 28.268 38.268 22 46 22V36H32Z"
                fill="url(#loader-gradient-1)"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.9 }}
                transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              />
              {/* Glowing Sprout Leaf 2 */}
              <motion.path
                d="M32 36C32 28.268 25.732 22 18 22V36H32Z"
                fill="url(#loader-gradient-2)"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.8 }}
                transition={{ duration: 0.8, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
              />
              {/* Center stem */}
              <motion.line
                x1="32"
                y1="36"
                x2="32"
                y2="50"
                stroke="#00e676"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              />
              <defs>
                <linearGradient id="loader-gradient-1" x1="32" y1="22" x2="46" y2="36" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#00e676" />
                  <stop offset="1" stopColor="#00a859" />
                </linearGradient>
                <linearGradient id="loader-gradient-2" x1="32" y1="22" x2="18" y2="36" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#69f0ae" />
                  <stop offset="1" stopColor="#00e676" />
                </linearGradient>
              </defs>
            </svg>

            {/* Cinematic text reveal */}
            <div style={{ overflow: 'hidden', textAlign: 'center' }}>
              <motion.h2
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  color: '#ffffff',
                  fontSize: '1.75rem',
                  fontWeight: 900,
                  fontFamily: 'var(--font-display)',
                  letterSpacing: '0.25em',
                  textTransform: 'uppercase'
                }}
              >
                Willowood
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                transition={{ duration: 0.8, delay: 1.2 }}
                style={{
                  color: 'rgba(255, 255, 255, 0.6)',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  marginTop: '0.5rem'
                }}
              >
                Nurturing Growth. Protecting Harvests.
              </motion.p>
            </div>
          </motion.div>

          {/* Glowing bottom loading bar */}
          <div style={{
            position: 'absolute',
            bottom: '10%',
            width: '180px',
            height: '2px',
            background: 'rgba(255, 255, 255, 0.05)',
            borderRadius: '1px',
            overflow: 'hidden'
          }}>
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 2.2, ease: "easeInOut" }}
              style={{
                height: '100%',
                background: 'linear-gradient(90deg, #00e676, #00a859)',
                borderRadius: '1px'
              }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
