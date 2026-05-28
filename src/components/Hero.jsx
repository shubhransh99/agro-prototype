import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';

export default function Hero() {
  const ref = useRef(null);
  
  // Track scroll relative to the hero section (which is 150vh tall to allow sticky scrolling)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  // Smooth out scroll inputs for fluid animations
  const smoothScrollY = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 26,
    restDelta: 0.001
  });

  // Background and canvas parallax/fade transformations
  const imgScale = useTransform(smoothScrollY, [0, 1], [1.05, 1.15]);
  const bgOpacity = useTransform(smoothScrollY, [0, 0.7], [0.35, 0]); // blends out to reveal clean 3D scene below
  
  // Typography translations
  const tagOpacity = useTransform(smoothScrollY, [0, 0.3], [1, 0]);
  const tagY = useTransform(smoothScrollY, [0, 0.3], [0, -30]);

  const titleOpacity = useTransform(smoothScrollY, [0, 0.4], [1, 0]);
  const titleY = useTransform(smoothScrollY, [0, 0.4], [0, -45]);

  const descOpacity = useTransform(smoothScrollY, [0, 0.5], [1, 0]);
  const descY = useTransform(smoothScrollY, [0, 0.5], [0, -60]);

  const buttonsOpacity = useTransform(smoothScrollY, [0, 0.6], [1, 0]);
  const buttonsY = useTransform(smoothScrollY, [0, 0.6], [0, -70]);

  const cardsOpacity = useTransform(smoothScrollY, [0, 0.75], [1, 0]);
  const cardsY = useTransform(smoothScrollY, [0, 0.75], [0, -80]);

  return (
    <section 
      ref={ref} 
      className="hero-section"
      style={{ 
        height: '160vh', 
        width: '100%', 
        position: 'relative', 
      }}
    >
      <div style={{
        position: 'sticky',
        top: 0,
        height: '100vh',
        width: '100%',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center'
      }}>
        {/* Cinematic Crop background image blending with 3D canvas */}
        <motion.div
          style={{
            position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
            backgroundImage: 'url(/hero_cinematic.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            scale: imgScale,
            opacity: bgOpacity,
            zIndex: 1,
            pointerEvents: 'none'
          }}
        />

        {/* Dark overlay for text legibility */}
        <div style={{
          position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
          background: 'linear-gradient(to bottom, rgba(5,10,21,0.7) 0%, rgba(5,10,21,0.85) 70%, #050a15 100%)',
          zIndex: 2,
          pointerEvents: 'none'
        }} />

        {/* Subtle grid lines overlays */}
        <div style={{
          position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
          zIndex: 3, pointerEvents: 'none', display: 'flex', justifyContent: 'space-between',
          padding: '0 8%'
        }}>
          {[1, 2, 3, 4].map((i) => (
            <div key={i} style={{ position: 'relative', width: '1px', height: '100%', background: 'rgba(255, 255, 255, 0.03)' }}>
              <div style={{ position: 'absolute', top: `${20 * i}%`, left: '-5px', color: 'rgba(255, 255, 255, 0.1)', fontSize: '8px', fontFamily: 'monospace' }}>+</div>
            </div>
          ))}
        </div>

        {/* Content Container */}
        <div 
          className="hero-content-container"
          style={{
            position: 'relative', 
            width: '100%',
            padding: '120px 8% 60px',
            zIndex: 10,
          }}
        >
          <div style={{ maxWidth: '900px' }}>
            {/* Tagline */}
            <motion.div style={{ opacity: tagOpacity, y: tagY }}>
              <span style={{
                display: 'inline-block',
                fontSize: '0.8rem', 
                fontWeight: 800, 
                letterSpacing: '0.3em', 
                textTransform: 'uppercase',
                color: 'var(--color-primary)', 
                marginBottom: '1.25rem'
              }}>
                Pioneering Agriscience Since 1985
              </span>
            </motion.div>

            {/* Title */}
            <motion.h1
              className="hero-title"
              style={{
                fontSize: 'clamp(3rem, 7vw, 5.2rem)', 
                fontWeight: 900, 
                lineHeight: 1.05, 
                marginBottom: '1.5rem',
                color: '#ffffff', 
                letterSpacing: '-0.04em',
                fontFamily: 'var(--font-display)',
                opacity: titleOpacity,
                y: titleY
              }}
            >
              Nurturing Growth,<br />
              <span className="gradient-text-hero">Protecting Harvests</span>
            </motion.h1>

            {/* Description */}
            <motion.p
              className="hero-desc"
              style={{
                fontSize: 'clamp(1rem, 2vw, 1.25rem)', 
                color: 'rgba(255,255,255,0.75)', 
                marginBottom: '2.5rem',
                maxWidth: '620px', 
                lineHeight: 1.7,
                opacity: descOpacity,
                y: descY
              }}
            >
              Empowering Indian agriculture with world-class crop protection solutions,
              bio-innovations, and sustainable smart farming practices.
            </motion.p>

            {/* Interactive Buttons */}
            <motion.div
              className="hero-buttons"
              style={{ 
                display: 'flex', 
                gap: '1.25rem', 
                alignItems: 'center',
                opacity: buttonsOpacity,
                y: buttonsY,
                flexWrap: 'wrap'
              }}
            >
              <button 
                className="btn-primary" 
                data-cursor="explore"
                style={{ padding: '1.1rem 2.2rem', fontSize: '1rem' }}
              >
                Explore Our Solutions <ArrowRight size={18} />
              </button>
              <button 
                className="btn-outline" 
                data-cursor="play"
                style={{
                  padding: '1.1rem 2.2rem', fontSize: '1rem',
                  borderColor: 'rgba(255,255,255,0.15)', color: '#fff'
                }}
              >
                <Play size={18} fill="#fff" /> Watch Our Story
              </button>
            </motion.div>

            {/* Business Divisions Cards Grid */}
            <motion.div 
              className="hero-divisions-grid"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '1.5rem',
                marginTop: '4.5rem',
                width: '100%',
                borderTop: '1px solid rgba(255,255,255,0.06)',
                paddingTop: '2.5rem',
                opacity: cardsOpacity,
                y: cardsY
              }}
            >
              {[
                { title: 'Crop Protection', desc: 'Protecting yields with world-class insecticides, herbicides, and fungicides.' },
                { title: 'Biologicals', desc: 'Eco-friendly formulations that nurture soil health and improve plant defense.' },
                { title: 'R&D Innovation', desc: 'State-of-the-art research centers driving next-generation crop protection.' }
              ].map((div, i) => (
                <div
                  key={i}
                  data-cursor="view"
                  style={{
                    background: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid rgba(255, 255, 255, 0.04)',
                    borderRadius: '16px',
                    padding: '1.75rem 1.5rem',
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                    transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(0, 230, 118, 0.35)';
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                    e.currentTarget.style.transform = 'translateY(-4px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.04)';
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <h4 style={{ color: '#fff', fontSize: '1.05rem', fontWeight: 800, marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.6rem', fontFamily: 'var(--font-display)' }}>
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#00e676', boxShadow: '0 0 8px #00e676' }} />
                    {div.title}
                  </h4>
                  <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', lineHeight: 1.6 }}>
                    {div.desc}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          style={{
            position: 'absolute', bottom: '2.5rem', left: '50%', transform: 'translateX(-50%)',
            width: '24px', height: '40px', borderRadius: '12px', border: '1.5px solid rgba(255,255,255,0.2)',
            display: 'flex', justifyContent: 'center', paddingTop: '8px', zIndex: 10,
            opacity: tagOpacity
          }}
        >
          <motion.div 
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            style={{ width: '3px', height: '8px', borderRadius: '2px', background: 'var(--color-primary)' }} 
          />
        </motion.div>
      </div>
    </section>
  );
}
