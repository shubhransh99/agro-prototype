import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Loader({ onComplete }) {
  const [isAnimating, setIsAnimating] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAnimating(false);
      setTimeout(onComplete, 600);
    }, 2200);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isAnimating && (
        <motion.div
          key="loader"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          style={{
            position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
            background: '#ffffff', zIndex: 9999, display: 'flex', flexDirection: 'column',
            justifyContent: 'center', alignItems: 'center'
          }}
        >
          {/* Animated logo mark */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            style={{
              width: '56px', height: '56px', borderRadius: '14px',
              background: 'var(--color-primary)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              marginBottom: '1.5rem'
            }}
          >
            <span style={{ color: '#fff', fontWeight: 800, fontSize: '1.5rem', fontFamily: 'var(--font-display)' }}>W</span>
          </motion.div>
          
          {/* Loading bar */}
          <div style={{ width: '120px', height: '3px', background: 'var(--color-border)', borderRadius: '2px', overflow: 'hidden' }}>
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
              style={{ height: '100%', background: 'var(--color-primary)', borderRadius: '2px' }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
