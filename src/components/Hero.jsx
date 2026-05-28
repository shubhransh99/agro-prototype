import React, { useRef, Suspense } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import { Canvas, useFrame } from '@react-three/fiber';

function Hero3DMesh() {
  const outerRef = useRef();
  const innerRef = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (outerRef.current) {
      outerRef.current.rotation.x = t * 0.04;
      outerRef.current.rotation.y = t * 0.06;
    }
    if (innerRef.current) {
      innerRef.current.rotation.x = -t * 0.08;
      innerRef.current.rotation.z = -t * 0.1;
    }
  });

  return (
    <group>
      {/* Outer geodesic wireframe */}
      <mesh ref={outerRef} scale={1.5}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color="#00e676"
          wireframe
          transparent
          opacity={0.45}
          emissive="#00e676"
          emissiveIntensity={0.7}
        />
      </mesh>
      
      {/* Inner glowing core */}
      <mesh ref={innerRef} scale={0.7}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#f59e0b"
          wireframe
          transparent
          opacity={0.65}
          emissive="#f59e0b"
          emissiveIntensity={0.8}
        />
      </mesh>
    </group>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  // Create a smoothed, physics-based scroll value that lags and eases nicely (like award winning websites)
  const smoothScrollY = useSpring(scrollYProgress, {
    stiffness: 70, // lower stiffness for that distinct, elegant scroll lag
    damping: 24,   // dampens to avoid bounce
    restDelta: 0.001
  });

  // Background parallax and fade (mapped to smooth scroll)
  const imgScale = useTransform(smoothScrollY, [0, 1], [1, 1.15]);
  const bgOpacity = useTransform(smoothScrollY, [0.8, 0.98], [1, 0]);
  const canvasOpacity = useTransform(smoothScrollY, [0.8, 0.95], [1, 0]);

  // Block-by-block scroll transformations (mapped to smooth scroll)
  const tagOpacity = useTransform(smoothScrollY, [0, 0.15, 0.85, 0.95], [1, 1, 0.5, 0]);
  const tagY = useTransform(smoothScrollY, [0, 0.15, 0.85, 0.95], [0, 0, -20, -40]);

  const titleOpacity = useTransform(smoothScrollY, [0, 0.25, 0.85, 0.95], [1, 1, 0.5, 0]);
  const titleY = useTransform(smoothScrollY, [0, 0.25, 0.85, 0.95], [0, 0, -30, -50]);

  const descOpacity = useTransform(smoothScrollY, [0.1, 0.35, 0.85, 0.95], [0, 1, 0.5, 0]);
  const descY = useTransform(smoothScrollY, [0.1, 0.35, 0.85, 0.95], [30, 0, -30, -50]);

  const buttonsOpacity = useTransform(smoothScrollY, [0.3, 0.55, 0.85, 0.95], [0, 1, 0.5, 0]);
  const buttonsY = useTransform(smoothScrollY, [0.3, 0.55, 0.85, 0.95], [30, 0, -30, -50]);

  const cardsOpacity = useTransform(smoothScrollY, [0.5, 0.75, 0.85, 0.95], [0, 1, 0.5, 0]);
  const cardsY = useTransform(smoothScrollY, [0.5, 0.75, 0.85, 0.95], [40, 0, -30, -50]);

  return (
    <section 
      ref={ref} 
      className="hero-section"
      style={{ 
        height: '220vh', 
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
        justifyContent: 'flex-end'
      }}>
        {/* Full-bleed Background Image with zoom-on-scroll */}
        <motion.div
          style={{
            position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
            backgroundImage: 'url(/hero_cinematic.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            scale: imgScale,
            opacity: bgOpacity
          }}
        />

        {/* Dark gradient overlay */}
        <div style={{
          position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
          background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.2) 60%, rgba(0,0,0,0.4) 100%)'
        }} />

        {/* Subtle Dot Grid Overlay */}
        <div style={{
          position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
          zIndex: 4, pointerEvents: 'none',
          opacity: 0.12,
          backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.15) 1px, transparent 1px)',
          backgroundSize: '32px 32px'
        }} />

        {/* Technical Line Grid Overlay */}
        <div style={{
          position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
          zIndex: 5, pointerEvents: 'none', display: 'flex', justifyContent: 'space-between',
          padding: '0 8%'
        }}>
          {[1, 2, 3, 4].map((i) => (
            <div key={i} style={{ position: 'relative', width: '1px', height: '100%', background: 'rgba(255, 255, 255, 0.05)' }}>
              <div style={{ position: 'absolute', top: '25%', left: '-5px', color: 'rgba(255, 255, 255, 0.2)', fontSize: '9px', fontFamily: 'monospace' }}>+</div>
              <div style={{ position: 'absolute', top: '65%', left: '-5px', color: 'rgba(255, 255, 255, 0.2)', fontSize: '9px', fontFamily: 'monospace' }}>+</div>
            </div>
          ))}
        </div>

        {/* 3D Decorative Floating Geometries */}
        <motion.div 
          className="hero-3d-canvas"
          style={{
            position: 'absolute',
            top: '20%',
            right: '8%',
            width: '450px',
            height: '450px',
            zIndex: 6,
            pointerEvents: 'none',
            opacity: canvasOpacity
          }}
        >
          <Canvas camera={{ position: [0, 0, 4.5], fov: 45 }}>
            <Suspense fallback={null}>
              <ambientLight intensity={0.6} />
              <pointLight position={[10, 10, 10]} intensity={1.5} color="#00e676" />
              <pointLight position={[-10, -10, -10]} intensity={1.0} color="#f59e0b" />
              <Hero3DMesh />
            </Suspense>
          </Canvas>
        </motion.div>

        {/* Content — bottom-left aligned like PI Industries */}
        <div 
          className="hero-content-container"
          style={{
            position: 'relative', 
            width: '100%',
            padding: '120px 8% 60px',
            zIndex: 10,
          }}
        >
          <div style={{ maxWidth: '1000px' }}>
            {/* Tagline */}
            <motion.div style={{ opacity: tagOpacity, y: tagY }}>
              <span style={{
                display: 'inline-block',
                fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.7)', marginBottom: '1.25rem'
              }}>
                Pioneering Agriscience Since 1985
              </span>
            </motion.div>

            {/* Title */}
            <motion.h1
              className="hero-title"
              style={{
                fontSize: '4.2rem', fontWeight: 800, lineHeight: 1.08, marginBottom: '1.5rem',
                color: '#ffffff', letterSpacing: '-0.02em',
                fontFamily: 'var(--font-display)',
                opacity: titleOpacity,
                y: titleY
              }}
            >
              Nurturing Growth,<br />
              Protecting Harvests
            </motion.h1>

            {/* Description */}
            <motion.p
              className="hero-desc"
              style={{
                fontSize: '1.2rem', color: 'rgba(255,255,255,0.85)', marginBottom: '2.5rem',
                maxWidth: '650px', lineHeight: 1.7,
                opacity: descOpacity,
                y: descY
              }}
            >
              Empowering Indian agriculture with world-class crop protection solutions,
              bio-innovations, and sustainable farming practices.
            </motion.p>

            {/* Buttons */}
            <motion.div
              className="hero-buttons"
              style={{ 
                display: 'flex', 
                gap: '1rem', 
                alignItems: 'center',
                opacity: buttonsOpacity,
                y: buttonsY
              }}
            >
              <button className="btn-primary" style={{ padding: '1rem 2rem', fontSize: '1rem' }}>
                Explore Our Solutions <ArrowRight size={18} />
              </button>
              <button className="btn-outline" style={{
                padding: '1rem 2rem', fontSize: '1rem',
                borderColor: 'rgba(255,255,255,0.3)', color: '#fff'
              }}>
                <Play size={18} /> Watch Our Story
              </button>
            </motion.div>

            {/* Business Divisions Cards Grid */}
            <motion.div 
              className="hero-divisions-grid"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '1.5rem',
                marginTop: '4rem',
                width: '100%',
                borderTop: '1px solid rgba(255,255,255,0.1)',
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
                  style={{
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(255, 255, 255, 0.06)',
                    borderRadius: '12px',
                    padding: '1.5rem',
                    backdropFilter: 'blur(8px)',
                    WebkitBackdropFilter: 'blur(8px)',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(0, 230, 118, 0.4)';
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.07)';
                    e.currentTarget.style.transform = 'translateY(-3px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.06)';
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <h4 style={{ color: '#fff', fontSize: '1rem', fontWeight: 700, marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#00e676' }} />
                    {div.title}
                  </h4>
                  <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', lineHeight: 1.5 }}>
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
            position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)',
            width: '24px', height: '40px', borderRadius: '12px', border: '2px solid rgba(255,255,255,0.3)',
            display: 'flex', justifyContent: 'center', paddingTop: '8px', zIndex: 10,
            opacity: canvasOpacity
          }}
        >
          <motion.div 
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            style={{ width: '3px', height: '8px', borderRadius: '2px', background: 'rgba(255,255,255,0.5)' }} 
          />
        </motion.div>
      </div>
    </section>
  );
}
