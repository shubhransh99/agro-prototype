import React, { useRef, Suspense, useState } from 'react';
import { motion } from 'framer-motion';
import { Beaker, Lightbulb, Target } from 'lucide-react';
import { Canvas, useFrame } from '@react-three/fiber';

function MolecularMesh() {
  const ringRef1 = useRef();
  const ringRef2 = useRef();
  const coreRef = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (ringRef1.current) {
      ringRef1.current.rotation.x = t * 0.3;
      ringRef1.current.rotation.y = t * 0.15;
    }
    if (ringRef2.current) {
      ringRef2.current.rotation.y = -t * 0.25;
      ringRef2.current.rotation.z = t * 0.2;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.1;
      coreRef.current.position.y = Math.sin(t * 0.5) * 0.05;
    }
  });

  return (
    <group>
      {/* Outer Orbit 1 */}
      <mesh ref={ringRef1}>
        <torusGeometry args={[0.95, 0.03, 8, 48]} />
        <meshStandardMaterial color="#00e676" emissive="#00e676" emissiveIntensity={1.2} transparent opacity={0.8} />
      </mesh>
      
      {/* Outer Orbit 2 */}
      <mesh ref={ringRef2}>
        <torusGeometry args={[0.95, 0.03, 8, 48]} />
        <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={1.2} transparent opacity={0.8} />
      </mesh>

      {/* Core Node */}
      <mesh ref={coreRef}>
        <dodecahedronGeometry args={[0.32, 0]} />
        <meshStandardMaterial color="#00a859" emissive="#00e676" emissiveIntensity={0.6} roughness={0.1} metalness={0.9} />
      </mesh>
    </group>
  );
}

const pillars = [
  {
    icon: <Beaker size={26} />,
    title: 'R&D Excellence',
    desc: 'State-of-the-art research centers driving next-generation crop protection technologies with global collaborations.'
  },
  {
    icon: <Target size={26} />,
    title: 'Precision Farming',
    desc: 'Digital tools and advisory services that help farmers make data-driven decisions for optimized inputs and yields.'
  },
  {
    icon: <Lightbulb size={26} />,
    title: 'Farmer Education',
    desc: 'Extensive on-ground programs and digital platforms educating farmers on best practices and modern techniques.'
  }
];

export default function InnovationSection({ theme }) {
  const [activeTab, setActiveTab] = useState(0);

  const containerBg = theme === 'dark' ? '#050a15' : '#f8fafc';
  const gridBorder = theme === 'dark' ? 'rgba(255, 255, 255, 0.03)' : 'rgba(0, 0, 0, 0.04)';
  const activeBorder = 'var(--color-primary)';
  const inactiveBorder = theme === 'dark' ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.06)';
  const activeBg = theme === 'dark' ? 'rgba(0, 230, 118, 0.03)' : 'rgba(0, 134, 78, 0.04)';
  const inactiveBg = theme === 'dark' ? 'rgba(255, 255, 255, 0.01)' : 'rgba(255, 255, 255, 0.6)';
  
  const meshCardBg = theme === 'dark' ? 'rgba(10, 18, 36, 0.75)' : 'rgba(255, 255, 255, 0.85)';
  const meshCardBorder = theme === 'dark' ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)';
  const meshCardShadow = theme === 'dark' 
    ? '0 20px 45px rgba(0, 0, 0, 0.4), 0 0 20px rgba(0, 230, 118, 0.05)' 
    : '0 20px 45px rgba(0, 0, 0, 0.08), 0 0 20px rgba(0, 134, 78, 0.02)';

  const gridShadow = theme === 'dark' ? '0 25px 50px -12px rgba(0, 0, 0, 0.5)' : '0 25px 50px -12px rgba(0, 0, 0, 0.08)';
  const imgOverlay = theme === 'dark' 
    ? 'linear-gradient(to top, rgba(5,10,21,0.6) 0%, transparent 60%)' 
    : 'linear-gradient(to top, rgba(255,255,255,0.4) 0%, transparent 60%)';

  return (
    <section id="rd" className="section" style={{ background: containerBg }}>
      {/* Grid line divider overlay */}
      <div style={{
        position: 'absolute', top: 0, bottom: 0, right: '8%', width: '1px', background: gridBorder
      }} />

      <div className="container">
        <div className="layout-grid split" style={{ gap: '4rem' }}>

          {/* Text + Interactive Pillars */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="section-label">Innovation & R&D</span>
              <h2 className="section-title">Science-Driven Agriculture</h2>
              <p className="section-desc" style={{ marginBottom: '2.5rem' }}>
                We invest significantly in research and development, partnering with global 
                institutions to bring breakthrough technologies to Indian farms.
              </p>
            </motion.div>

            {/* Vertical selectable tabs */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {pillars.map((p, idx) => {
                const isActive = activeTab === idx;
                const cardShadow = isActive ? (theme === 'dark' ? '0 10px 30px -10px rgba(0, 230, 118, 0.15)' : '0 10px 30px -10px rgba(0, 134, 78, 0.1)') : 'none';
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                    onClick={() => setActiveTab(idx)}
                    data-cursor="grow"
                    style={{
                      display: 'flex', gap: '1.25rem', alignItems: 'flex-start',
                      padding: '1.5rem 1.25rem', borderRadius: '16px',
                      border: isActive ? `1px solid ${activeBorder}` : `1px solid ${inactiveBorder}`,
                      background: isActive ? activeBg : inactiveBg,
                      cursor: 'pointer',
                      transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                      boxShadow: cardShadow
                    }}
                    onMouseEnter={(e) => {
                      if (!isActive) {
                        e.currentTarget.style.borderColor = theme === 'dark' ? 'rgba(255, 255, 255, 0.15)' : 'rgba(0, 0, 0, 0.12)';
                        e.currentTarget.style.background = theme === 'dark' ? 'rgba(255, 255, 255, 0.03)' : 'rgba(0, 0, 0, 0.02)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isActive) {
                        e.currentTarget.style.borderColor = inactiveBorder;
                        e.currentTarget.style.background = inactiveBg;
                      }
                    }}
                  >
                    <div style={{
                      width: '46px', height: '46px', borderRadius: '10px',
                      background: isActive ? 'var(--color-primary-light)' : (theme === 'dark' ? 'rgba(255, 255, 255, 0.03)' : 'rgba(0, 0, 0, 0.02)'), 
                      color: isActive ? 'var(--color-primary)' : 'var(--color-text-muted)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                      transition: 'all 0.3s'
                    }}>
                      {p.icon}
                    </div>
                    <div>
                      <h4 style={{ 
                        fontSize: '1.1rem', 
                        fontWeight: 800, 
                        marginBottom: '0.25rem', 
                        color: 'var(--color-text)',
                        fontFamily: 'var(--font-display)' 
                      }}>
                        {p.title}
                      </h4>
                      <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', lineHeight: 1.55 }}>
                        {p.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Image Container with 3D Overlays */}
          <div style={{ position: 'relative' }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              style={{ 
                borderRadius: '24px', 
                overflow: 'hidden', 
                boxShadow: gridShadow,
                border: `1px solid ${meshCardBorder}`
              }}
            >
              <img 
                src="/research_lab.png" 
                alt="Agricultural research laboratory" 
                style={{ width: '100%', height: '540px', objectFit: 'cover', display: 'block' }} 
              />
              <div style={{
                position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                background: imgOverlay,
                pointerEvents: 'none'
              }} />
            </motion.div>

            {/* Overlapping Floating Glassmorphic 3D Molecule */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="innovation-3d-canvas"
              style={{
                position: 'absolute',
                bottom: '-25px',
                left: '-25px',
                width: '200px',
                height: '200px',
                background: meshCardBg,
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                borderRadius: '24px',
                boxShadow: meshCardShadow,
                border: `1px solid ${meshCardBorder}`,
                zIndex: 10,
                padding: '8px'
              }}
            >
              <Canvas camera={{ position: [0, 0, 2.5], fov: 45 }}>
                <Suspense fallback={null}>
                  <ambientLight intensity={theme === 'dark' ? 0.5 : 0.85} />
                  <pointLight position={[5, 5, 5]} intensity={1.5} color="#00e676" />
                  <pointLight position={[-5, -5, -5]} intensity={0.5} color="#f59e0b" />
                  <MolecularMesh />
                </Suspense>
              </Canvas>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
