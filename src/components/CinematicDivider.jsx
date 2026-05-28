import React, { Suspense, useRef } from 'react';
import { motion } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Animated morphing blob (light-theme optimized)
function MorphingBlob() {
  const meshRef = useRef();
  const materialRef = useRef();

  useFrame((state) => {
    if (!meshRef.current || !materialRef.current) return;
    const t = state.clock.elapsedTime;
    
    meshRef.current.rotation.x = t * 0.1;
    meshRef.current.rotation.y = t * 0.15;
    meshRef.current.rotation.z = t * 0.05;

    // Morphing effect via vertex displacement
    const geometry = meshRef.current.geometry;
    const positionAttribute = geometry.attributes.position;
    const originalPositions = geometry.userData.originalPositions;

    if (!originalPositions) {
      geometry.userData.originalPositions = new Float32Array(positionAttribute.array);
      return;
    }

    for (let i = 0; i < positionAttribute.count; i++) {
      const ix = i * 3;
      const ox = originalPositions[ix];
      const oy = originalPositions[ix + 1];
      const oz = originalPositions[ix + 2];

      const displacement = 
        Math.sin(ox * 2 + t * 0.8) * 0.15 +
        Math.sin(oy * 3 + t * 0.6) * 0.1 +
        Math.cos(oz * 2.5 + t * 0.7) * 0.12;

      const length = Math.sqrt(ox * ox + oy * oy + oz * oz);
      if (length > 0) {
        positionAttribute.array[ix] = ox + (ox / length) * displacement;
        positionAttribute.array[ix + 1] = oy + (oy / length) * displacement;
        positionAttribute.array[ix + 2] = oz + (oz / length) * displacement;
      }
    }
    positionAttribute.needsUpdate = true;

    // Color shift (soft green-blue hue)
    const hue = (Math.sin(t * 0.2) * 0.08 + 0.38);
    materialRef.current.color.setHSL(hue, 0.7, 0.5);
    materialRef.current.emissive.setHSL(hue, 0.8, 0.1);
  });

  return (
    <mesh ref={meshRef} scale={2.5}>
      <icosahedronGeometry args={[1, 5]} />
      <meshStandardMaterial
        ref={materialRef}
        color="#00a859"
        emissive="#00a859"
        emissiveIntensity={0.7}
        wireframe
        transparent
        opacity={0.25}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

// Orbiting particles around the blob (light-theme optimized)
function OrbitingParticles({ count = 150 }) {
  const pointsRef = useRef();

  const positions = React.useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 2 + Math.random() * 2;
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return pos;
  }, [count]);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.08;
      pointsRef.current.rotation.x = state.clock.elapsedTime * 0.04;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#00a859"
        transparent
        opacity={0.45}
        sizeAttenuation
        blending={THREE.NormalBlending}
        depthWrite={false}
      />
    </points>
  );
}

export default function CinematicDivider({ theme }) {
  const words = ['Science.', 'Nature.', 'Growth.'];

  return (
    <section style={{
      position: 'relative',
      height: '60vh',
      minHeight: '400px',
      overflow: 'hidden',
      background: theme === 'dark'
        ? 'linear-gradient(to bottom, #050a15 0%, rgba(0, 230, 118, 0.04) 50%, #050a15 100%)'
        : 'linear-gradient(to bottom, #ffffff 0%, rgba(0, 134, 78, 0.04) 50%, #ffffff 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      {/* 3D Canvas Background */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0,
        width: '100%', height: '100%',
        zIndex: 1,
        pointerEvents: 'none',
      }}>
        <Canvas camera={{ position: [0, 0, 6], fov: 50 }}>
          <Suspense fallback={null}>
            <ambientLight intensity={theme === 'dark' ? 0.5 : 0.85} />
            <pointLight position={[5, 5, 5]} intensity={1.5} color="#00a859" />
            <pointLight position={[-5, -3, 3]} intensity={1.0} color="#00864e" />
            <MorphingBlob />
            <OrbitingParticles />
            <fog attach="fog" args={[theme === 'dark' ? '#050a15' : '#ffffff', 4, 12]} />
          </Suspense>
        </Canvas>
      </div>

      {/* Gradient overlays */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0,
        width: '100%', height: '100%',
        zIndex: 2,
        background: theme === 'dark'
          ? `
            linear-gradient(to bottom, #050a15, transparent 20%, transparent 80%, #050a15),
            radial-gradient(ellipse at center, transparent 30%, #050a15 90%)
          `
          : `
            linear-gradient(to bottom, #ffffff, transparent 20%, transparent 80%, #ffffff),
            radial-gradient(ellipse at center, transparent 30%, #ffffff 90%)
          `,
        pointerEvents: 'none',
      }} />

      {/* Text Content */}
      <div style={{
        position: 'relative',
        zIndex: 10,
        textAlign: 'center',
        padding: '0 1rem',
      }}>
        <div style={{
          display: 'flex',
          gap: '1.5rem',
          justifyContent: 'center',
          flexWrap: 'wrap',
        }}>
          {words.map((word, idx) => (
            <motion.span
              key={word}
              initial={{ opacity: 0, y: 30, filter: 'blur(5px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                duration: 0.8,
                delay: idx * 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{
                fontSize: 'clamp(2.5rem, 7vw, 5rem)',
                fontWeight: 900,
                fontFamily: 'var(--font-display)',
                letterSpacing: '-0.03em',
                color: idx === 2 ? 'transparent' : 'var(--color-text)',
                background: idx === 2
                  ? 'linear-gradient(135deg, var(--color-primary), var(--color-secondary), var(--color-accent))'
                  : 'none',
                backgroundClip: idx === 2 ? 'text' : undefined,
                WebkitBackgroundClip: idx === 2 ? 'text' : undefined,
                WebkitTextFillColor: idx === 2 ? 'transparent' : undefined,
              }}
            >
              {word}
            </motion.span>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          style={{
            marginTop: '1.5rem',
            color: 'var(--color-text-muted)',
            fontSize: '1.1rem',
            maxWidth: '500px',
            margin: '1.5rem auto 0',
            lineHeight: 1.7,
          }}
        >
          Where breakthrough research meets the earth's potential.
          Transforming agriculture for a better tomorrow.
        </motion.p>
      </div>
    </section>
  );
}
