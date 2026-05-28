import React, { useRef, Suspense } from 'react';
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
        <torusGeometry args={[0.95, 0.04, 8, 48]} />
        <meshStandardMaterial color="#00a859" emissive="#00a859" emissiveIntensity={0.7} />
      </mesh>
      
      {/* Outer Orbit 2 */}
      <mesh ref={ringRef2}>
        <torusGeometry args={[0.95, 0.04, 8, 48]} />
        <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={0.8} />
      </mesh>

      {/* Core Node */}
      <mesh ref={coreRef}>
        <dodecahedronGeometry args={[0.35, 0]} />
        <meshStandardMaterial color="#00864e" emissive="#00864e" emissiveIntensity={0.4} roughness={0.2} metalness={0.8} />
      </mesh>
    </group>
  );
}

const pillars = [
  {
    icon: <Beaker size={28} />,
    title: 'R&D Excellence',
    desc: 'State-of-the-art research centers driving next-generation crop protection technologies with global collaborations.'
  },
  {
    icon: <Target size={28} />,
    title: 'Precision Farming',
    desc: 'Digital tools and advisory services that help farmers make data-driven decisions for optimized inputs and yields.'
  },
  {
    icon: <Lightbulb size={28} />,
    title: 'Farmer Education',
    desc: 'Extensive on-ground programs and digital platforms educating farmers on best practices and modern techniques.'
  }
];

export default function InnovationSection() {
  return (
    <section id="innovation" className="section">
      <div className="container">
        <div className="about-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>

          {/* Text + Cards */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
            >
              <span className="section-label">Innovation & R&D</span>
              <h2 className="section-title">Science-Driven Agriculture</h2>
              <p className="section-desc" style={{ marginBottom: '2.5rem' }}>
                We invest significantly in research and development, partnering with global 
                institutions to bring breakthrough technologies to Indian farms.
              </p>
            </motion.div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {pillars.map((p, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  style={{
                    display: 'flex', gap: '1rem', alignItems: 'flex-start',
                    padding: '1.25rem', borderRadius: '10px',
                    border: '1px solid var(--color-border)',
                    transition: 'background 0.2s',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'var(--color-surface)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  <div style={{
                    width: '44px', height: '44px', borderRadius: '10px',
                    background: 'var(--color-primary-light)', color: 'var(--color-primary)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                  }}>
                    {p.icon}
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.25rem' }}>{p.title}</h4>
                    <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', lineHeight: 1.5 }}>{p.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Image Container with 3D Overlays */}
          <div style={{ position: 'relative' }}>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              style={{ borderRadius: '16px', overflow: 'hidden', boxShadow: '0 20px 40px -15px rgba(0,0,0,0.1)' }}
            >
              <img 
                src="/research_lab.png" 
                alt="Agricultural research laboratory" 
                style={{ width: '100%', height: '520px', objectFit: 'cover', display: 'block' }} 
              />
            </motion.div>

            {/* Overlapping Floating 3D Molecule */}
            <div 
              className="innovation-3d-canvas"
              style={{
                position: 'absolute',
                bottom: '-30px',
                left: '-30px',
                width: '180px',
                height: '180px',
                background: '#ffffff',
                borderRadius: '24px',
                boxShadow: '0 12px 30px rgba(0,0,0,0.08)',
                border: '1px solid var(--color-border)',
                zIndex: 10,
                padding: '10px'
              }}
            >
              <Canvas camera={{ position: [0, 0, 2.5], fov: 45 }}>
                <Suspense fallback={null}>
                  <ambientLight intensity={0.7} />
                  <pointLight position={[5, 5, 5]} intensity={1.5} color="#00a859" />
                  <MolecularMesh />
                </Suspense>
              </Canvas>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
