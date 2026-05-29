import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function AboutSection() {
  const containerRef = useRef(null);
  
  // Track scroll inside the About Section for parallax shifts
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const smoothScroll = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });
  const yParallax = useTransform(smoothScroll, [0, 1], [-40, 40]);

  return (
    <section id="aboutus" ref={containerRef} className="section" style={{ background: 'transparent' }}>
      {/* Decorative vertical lines and coordinates */}
      <div style={{
        position: 'absolute', top: 0, bottom: 0, left: '8%', width: '1px', background: 'rgba(255, 255, 255, 0.03)'
      }} />
      <div style={{
        position: 'absolute', top: '10%', left: 'calc(8% - 5px)', color: 'rgba(255, 255, 255, 0.1)', fontSize: '8px', fontFamily: 'monospace'
      }}>
        LAT: 28.6139° N
      </div>

      <div className="container">
        <div className="layout-grid split" style={{ gap: '4rem' }}>
          
          {/* Parallax Image Block */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ position: 'relative' }}
          >
            {/* Image frame */}
            <div style={{ 
              borderRadius: '24px', 
              overflow: 'hidden', 
              position: 'relative',
              border: '1px solid rgba(255, 255, 255, 0.06)',
              boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
            }}>
              <motion.img 
                src="/farmer_field.png" 
                alt="Indian farmer in field" 
                style={{ 
                  width: '100%', 
                  height: 'var(--about-img-height, 480px)', 
                  objectFit: 'cover', 
                  display: 'block',
                  y: yParallax 
                }} 
              />
              {/* Glowing gradient overlay */}
              <div style={{
                position: 'absolute',
                top: 0, left: 0, width: '100%', height: '100%',
                background: 'linear-gradient(to top, rgba(5,10,21,0.6) 0%, transparent 60%)',
                pointerEvents: 'none'
              }} />
            </div>

            {/* Glowing Accent bar floating beneath */}
            <div style={{ 
              position: 'absolute', 
              bottom: '-8px', 
              left: '10%', 
              right: '10%', 
              height: '4px', 
              background: 'linear-gradient(90deg, transparent, var(--color-primary), transparent)',
              boxShadow: '0 0 15px var(--color-primary)',
              borderRadius: '2px'
            }} />
          </motion.div>

          {/* Editorial Copy Block */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          >
            <span className="section-label">About Willowood</span>
            <h2 className="section-title">A Legacy of Trust in Indian Agriculture</h2>
            <p className="section-desc" style={{ marginBottom: '1.5rem', color: 'rgba(255, 255, 255, 0.8)' }}>
              For over three decades, Willowood Agritech has been at the forefront of India's agricultural 
              revolution. We develop, manufacture, and market a wide range of crop protection products 
              that empower farmers with the tools they need to protect their livelihoods and feed the nation.
            </p>
            <p className="section-desc" style={{ marginBottom: '2.5rem', fontSize: '1rem', color: 'var(--color-text-muted)' }}>
              Our commitment extends beyond products — we invest deeply in farmer education, 
              sustainable irrigation practices, and cutting-edge R&D laboratories to ensure that Indian agriculture 
              remains resilient, climate-smart, and highly productive for generations to come.
            </p>
            
            <a 
              href="#products" 
              data-cursor="explore"
              style={{ 
                display: 'inline-flex', 
                alignItems: 'center', 
                gap: '0.75rem', 
                color: 'var(--color-primary)', 
                fontWeight: 700, 
                fontSize: '0.95rem',
                letterSpacing: '0.02em',
                transition: 'gap 0.3s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.gap = '1rem'}
              onMouseLeave={(e) => e.currentTarget.style.gap = '0.75rem'}
            >
              Explore Our Product Portfolio <ArrowRight size={18} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
