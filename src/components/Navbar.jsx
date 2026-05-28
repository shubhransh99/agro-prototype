import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navTextColor = scrolled ? 'var(--color-text)' : 'rgba(255, 255, 255, 0.8)';
  const navHoverColor = scrolled ? 'var(--color-primary)' : '#00e676';

  return (
    <>
      <nav
        className={`glass-nav ${scrolled ? 'scrolled' : ''}`}
        style={{
          position: 'fixed',
          top: 0, left: 0,
          width: '100%',
          zIndex: 100,
        }}
      >
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '1rem 1.5rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            style={{
              fontSize: '1.5rem',
              fontWeight: 900,
              fontFamily: 'var(--font-display)',
              letterSpacing: '-0.02em',
            }}
          >
            <span className={scrolled ? 'gradient-text' : 'gradient-text-hero'}>WILLOWWOOD</span>
          </motion.div>

          {/* Desktop links */}
          <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
            <div className="nav-links" style={{ display: 'flex', gap: '2rem' }}>
              {['About Us', 'Products', 'R&D', 'Investors'].map((link) => (
                <a
                  key={link}
                  href="#"
                  style={{
                    color: navTextColor,
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                    fontWeight: 500,
                    position: 'relative',
                    padding: '0.25rem 0',
                    transition: 'color 0.3s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = navHoverColor;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = navTextColor;
                  }}
                >
                  {link}
                  <span style={{
                    position: 'absolute',
                    bottom: 0,
                    left: '50%',
                    transform: 'translateX(-50%) scaleX(0)',
                    width: '100%',
                    height: '2px',
                    background: navHoverColor,
                    borderRadius: '1px',
                    transition: 'transform 0.3s ease',
                    transformOrigin: 'center',
                  }}
                    className="nav-underline"
                  />
                </a>
              ))}
            </div>
            <button
              className="btn-primary navbar-btn"
              style={{
                padding: '0.6rem 1.5rem',
                fontSize: '0.9rem',
              }}
            >
              Partner With Us
            </button>
            <div
              className="mobile-menu-icon"
              onClick={() => setIsOpen(!isOpen)}
              style={{
                cursor: 'pointer',
                color: navTextColor,
                transition: 'color 0.3s',
              }}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'fixed',
              top: '70px', left: 0,
              width: '100%',
              background: 'rgba(5, 10, 21, 0.95)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
              padding: '2rem',
              zIndex: 99,
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem',
              alignItems: 'center',
            }}
          >
            {['About Us', 'Products', 'R&D', 'Investors'].map((link, idx) => (
              <motion.a
                key={link}
                href="#"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                style={{
                  color: 'rgba(255, 255, 255, 0.7)',
                  textDecoration: 'none',
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  transition: 'color 0.3s',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = '#00e676'; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255, 255, 255, 0.7)'; }}
              >
                {link}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
