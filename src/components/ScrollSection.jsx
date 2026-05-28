import React, { Suspense } from 'react';
import { motion } from 'framer-motion';
import { Leaf, ShieldCheck, Microscope, Droplets, Sun, Sprout } from 'lucide-react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useRef } from 'react';

// 3D floating geometry for background (light theme optimized)
function FloatingGeometry({ theme }) {
  const group1 = useRef();
  const group2 = useRef();
  const group3 = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (group1.current) {
      group1.current.rotation.x = t * 0.15;
      group1.current.rotation.y = t * 0.1;
      group1.current.position.y = Math.sin(t * 0.3) * 0.5;
    }
    if (group2.current) {
      group2.current.rotation.x = t * 0.1;
      group2.current.rotation.z = t * 0.15;
      group2.current.position.y = Math.cos(t * 0.4) * 0.4 - 1;
    }
    if (group3.current) {
      group3.current.rotation.y = t * 0.12;
      group3.current.rotation.z = t * 0.08;
      group3.current.position.y = Math.sin(t * 0.25 + 1) * 0.6 + 0.5;
    }
  });

  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[5, 5, 5]} intensity={1.5} color="#00864e" />
      <pointLight position={[-5, -5, -5]} intensity={1.0} color="#00a859" />
      
      {/* Octahedron */}
      <mesh ref={group1} position={[-4, 0, -5]}>
        <octahedronGeometry args={[1.2, 0]} />
        <meshStandardMaterial
          color="#00a859"
          wireframe
          transparent
          opacity={0.22}
          emissive="#00a859"
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* Torus Knot */}
      <mesh ref={group2} position={[5, -1, -6]}>
        <torusKnotGeometry args={[0.8, 0.2, 64, 16]} />
        <meshStandardMaterial
          color="#00a859"
          wireframe
          transparent
          opacity={0.18}
          emissive="#00a859"
          emissiveIntensity={0.4}
        />
      </mesh>

      {/* Icosahedron */}
      <mesh ref={group3} position={[0, 2, -8]}>
        <icosahedronGeometry args={[1.5, 0]} />
        <meshStandardMaterial
          color="#00a859"
          wireframe
          transparent
          opacity={0.16}
          emissive="#00a859"
          emissiveIntensity={0.3}
        />
      </mesh>

      <fog attach="fog" args={[theme === 'dark' ? '#030712' : '#f8fafc', 5, 20]} />
    </>
  );
}

const features = [
  {
    icon: <Leaf size={28} />,
    title: 'Sustainable Growth',
    desc: 'Eco-conscious formulations designed to nurture soil health and promote biodiversity in farming ecosystems.',
    color: '#00864e',
  },
  {
    icon: <Microscope size={28} />,
    title: 'Advanced R&D',
    desc: 'Powered by continuous innovation and cutting-edge biotech with a dedicated team of 800+ scientists.',
    color: '#00a859',
  },
  {
    icon: <ShieldCheck size={28} />,
    title: 'Crop Protection',
    desc: 'Defending yields against evolving global agricultural threats with award-winning formulations.',
    color: '#10b981',
  },
  {
    icon: <Droplets size={28} />,
    title: 'Water Efficiency',
    desc: 'Smart irrigation-compatible products that maximize water utilization for drought-prone regions.',
    color: '#2563eb',
  },
  {
    icon: <Sun size={28} />,
    title: 'Climate Resilience',
    desc: 'Engineered solutions that help crops withstand extreme weather and changing climate conditions.',
    color: '#d97706',
  },
  {
    icon: <Sprout size={28} />,
    title: 'Seed Treatment',
    desc: 'Premium seed coatings that boost germination rates and protect seedlings from early-stage threats.',
    color: '#16a34a',
  },
];

// Variants for staggered card animations
const cardVariants = [
  { initial: { opacity: 0, x: -30 } },
  { initial: { opacity: 0, y: 30 } },
  { initial: { opacity: 0, x: 30 } },
  { initial: { opacity: 0, x: -30 } },
  { initial: { opacity: 0, y: 30 } },
  { initial: { opacity: 0, x: 30 } },
];

export default function ScrollSection({ theme }) {
  return (
    <section style={{
      padding: '7rem 2rem',
      background: theme === 'dark' ? 'linear-gradient(180deg, #050a15 0%, #030712 100%)' : 'linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* 3D Background Canvas */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0,
        width: '100%', height: '100%',
        zIndex: 0,
        opacity: 0.8,
        pointerEvents: 'none',
      }}>
        <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
          <Suspense fallback={null}>
            <FloatingGeometry theme={theme} />
          </Suspense>
        </Canvas>
      </div>

      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 2,
      }}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <span style={{
            display: 'inline-block',
            fontSize: '0.8rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--color-primary)',
            fontWeight: 600,
            marginBottom: '1rem',
          }}>
            Core Capabilities
          </span>
          <h2 style={{
            fontSize: '3rem',
            fontWeight: 800,
            letterSpacing: '-0.02em',
            color: 'var(--color-text)',
            lineHeight: 1.15,
            fontFamily: 'var(--font-display)',
            marginBottom: '1.5rem',
          }}>
            Elevating Agricultural <br />
            <span className="gradient-text">Standards Worldwide</span>
          </h2>
          <p style={{
            color: 'var(--color-text-muted)',
            fontSize: '1.15rem',
            maxWidth: '650px',
            margin: '0 auto',
            lineHeight: 1.7,
          }}>
            We merge deep scientific research with practical farming needs to
            deliver solutions that are both powerful and safe.
          </p>
        </motion.div>

        {/* Features grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '1.5rem',
        }}>
          {features.map((feat, idx) => (
            <motion.div
              key={idx}
              initial={cardVariants[idx].initial}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.7,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              data-cursor="view"
              style={{
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid rgba(255, 255, 255, 0.04)',
                borderRadius: '16px',
                padding: '2.5rem 2rem',
                transition: 'border-color 0.3s ease, background 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = `${feat.color}60`;
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = `0 12px 30px -5px ${feat.color}25`;
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.04)';
                e.currentTarget.style.transform = 'translateY(0px)';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)';
              }}
            >
              <div style={{
                marginBottom: '1.5rem',
                width: '56px',
                height: '56px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '14px',
                background: `${feat.color}12`,
                color: feat.color,
              }}>
                {feat.icon}
              </div>
              <h3 style={{
                fontSize: '1.35rem',
                marginBottom: '0.75rem',
                color: 'var(--color-text)',
                fontWeight: 700,
                fontFamily: 'var(--font-display)',
              }}>
                {feat.title}
              </h3>
              <p style={{
                color: 'var(--color-text-muted)',
                lineHeight: 1.7,
                fontSize: '0.95rem',
              }}>
                {feat.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
