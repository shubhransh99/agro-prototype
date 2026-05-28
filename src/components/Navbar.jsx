import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import LogoIcon from './LogoIcon';

export default function Navbar({ theme, setTheme }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navTextColor = 'rgba(255, 255, 255, 0.85)';
  const navHoverColor = 'var(--color-primary)';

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
          padding: scrolled ? '0.85rem 1.5rem' : '1.25rem 1.5rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          transition: 'padding 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
        }}>
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              cursor: 'pointer'
            }}
          >
            <LogoIcon size={32} theme={scrolled || theme === 'light' ? 'light' : 'dark'} />
            <span 
              className={scrolled || theme === 'light' ? 'gradient-text' : 'gradient-text-hero'}
              style={{
                fontSize: '1.35rem',
                fontWeight: 900,
                fontFamily: 'var(--font-display)',
                letterSpacing: '0.15em',
                lineHeight: 1
              }}
            >
              WILLOWOOD
            </span>
          </motion.div>

          {/* Desktop links */}
          <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
            <div className="nav-links" style={{ display: 'flex', gap: '2.25rem' }}>
              {['About Us', 'Products', 'R&D', 'Investors'].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase().replace(' ', '')}`}
                  style={{
                    color: scrolled || theme === 'light' ? 'var(--color-text)' : navTextColor,
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    letterSpacing: '0.05em',
                    position: 'relative',
                    padding: '0.5rem 0',
                    transition: 'color 0.3s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = navHoverColor;
                    const underline = e.currentTarget.querySelector('.nav-underline');
                    if (underline) underline.style.transform = 'translateX(-50%) scaleX(1)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = scrolled || theme === 'light' ? 'var(--color-text)' : navTextColor;
                    const underline = e.currentTarget.querySelector('.nav-underline');
                    if (underline) underline.style.transform = 'translateX(-50%) scaleX(0)';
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
                    background: 'var(--color-primary)',
                    borderRadius: '1px',
                    transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                    transformOrigin: 'center',
                  }}
                    className="nav-underline"
                  />
                </a>
              ))}
            </div>
            
            <button
              className="btn-primary navbar-btn"
              data-cursor="partner"
              style={{
                padding: '0.65rem 1.5rem',
                fontSize: '0.85rem',
                borderRadius: '10px',
              }}
            >
              Partner With Us
            </button>

            {/* Desktop Theme Switcher */}
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              data-cursor="click"
              className="navbar-btn"
              aria-label="Toggle theme"
              style={{
                background: 'transparent',
                border: 'none',
                color: scrolled || theme === 'light' ? 'var(--color-text)' : '#ffffff',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '0.5rem',
                borderRadius: '50%',
                transition: 'all 0.3s',
              }}
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <div
              className="mobile-menu-icon"
              onClick={() => setIsOpen(!isOpen)}
              style={{
                cursor: 'pointer',
                color: scrolled || theme === 'light' ? 'var(--color-text)' : '#ffffff',
                transition: 'color 0.3s',
                zIndex: 101,
              }}
            >
              {isOpen ? <X size={26} /> : <Menu size={26} />}
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100vh' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            style={{
              position: 'fixed',
              top: 0, left: 0,
              width: '100%',
              background: theme === 'dark' ? 'rgba(5, 10, 21, 0.98)' : 'rgba(255, 255, 255, 0.98)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              padding: '6rem 2rem 2rem',
              zIndex: 99,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '2rem',
              overflow: 'hidden'
            }}
          >
            {/* Glowing background brand trace in mobile menu */}
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              fontSize: '12vw',
              fontWeight: 900,
              color: theme === 'dark' ? 'rgba(255, 255, 255, 0.015)' : 'rgba(0, 0, 0, 0.015)',
              fontFamily: 'var(--font-display)',
              letterSpacing: '0.2em',
              userSelect: 'none',
              pointerEvents: 'none'
            }}>
              WILLOWOOD
            </div>

            {['About Us', 'Products', 'R&D', 'Investors'].map((link, idx) => (
              <motion.a
                key={link}
                href={`#${link.toLowerCase().replace(' ', '')}`}
                onClick={() => setIsOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: idx * 0.08, duration: 0.4 }}
                style={{
                  color: theme === 'dark' ? 'rgba(255, 255, 255, 0.75)' : 'rgba(15, 23, 42, 0.75)',
                  textDecoration: 'none',
                  fontSize: '1.75rem',
                  fontWeight: 800,
                  fontFamily: 'var(--font-display)',
                  letterSpacing: '0.05em',
                  transition: 'color 0.3s',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--color-primary)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = theme === 'dark' ? 'rgba(255, 255, 255, 0.75)' : 'rgba(15, 23, 42, 0.75)'; }}
              >
                {link}
              </motion.a>
            ))}
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '100%', maxWidth: '280px', marginTop: '2rem' }}>
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: 0.4 }}
                onClick={() => setIsOpen(false)}
                className="btn-primary"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                Partner With Us
              </motion.button>
              
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: 0.48 }}
                onClick={() => {
                  setTheme(theme === 'dark' ? 'light' : 'dark');
                  setIsOpen(false);
                }}
                className="btn-outline"
                style={{ width: '100%', justifyContent: 'center', display: 'flex', gap: '0.5rem', alignItems: 'center' }}
              >
                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />} Switch Theme
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
