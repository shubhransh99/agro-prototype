import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/* ================================================================
   PARTICLE FIELD — Thousands of tiny glowing particles that form
   organic, flowing patterns. Mouse-reactive lighting.
   ================================================================ */

function ParticleField({ count = 3000 }) {
  const meshRef = useRef();
  const lightRef = useRef();

  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const speeds = new Float32Array(count);
    const offsets = new Float32Array(count);
    
    for (let i = 0; i < count; i++) {
      // Distribute particles in a large sphere
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const radius = 3 + Math.random() * 12;
      
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
      
      scales[i] = Math.random() * 0.5 + 0.1;
      speeds[i] = Math.random() * 0.3 + 0.1;
      offsets[i] = Math.random() * Math.PI * 2;
    }
    return { positions, scales, speeds, offsets };
  }, [count]);

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.elapsedTime;
    const posArray = meshRef.current.geometry.attributes.position.array;
    
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const speed = particles.speeds[i];
      const offset = particles.offsets[i];
      
      // Organic flowing motion
      posArray[i3] += Math.sin(time * speed + offset) * 0.003;
      posArray[i3 + 1] += Math.cos(time * speed * 0.7 + offset) * 0.004;
      posArray[i3 + 2] += Math.sin(time * speed * 0.5 + offset * 1.5) * 0.002;
    }
    meshRef.current.geometry.attributes.position.needsUpdate = true;
    
    // Mouse-reactive point light
    if (lightRef.current) {
      lightRef.current.position.x = state.pointer.x * 8;
      lightRef.current.position.y = state.pointer.y * 5 + 2;
    }
  });

  return (
    <>
      <pointLight
        ref={lightRef}
        intensity={4}
        color="#00e676"
        distance={25}
      />
      <points ref={meshRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={count}
            array={particles.positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.04}
          color="#00e676"
          transparent
          opacity={0.7}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </>
  );
}

/* ================================================================
   FLOATING MOLECULE — A molecular structure built from spheres 
   and connecting cylinders, slowly rotating with glow
   ================================================================ */

function FloatingMolecule({ position, scale = 1, rotationSpeed = 0.3 }) {
  const groupRef = useRef();

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.rotation.y = t * rotationSpeed;
    groupRef.current.rotation.x = Math.sin(t * 0.2) * 0.3;
    groupRef.current.position.y = position[1] + Math.sin(t * 0.5) * 0.5;
  });

  const atomColor = '#00e676';
  const bondColor = '#004d40';
  const glowColor = '#00e676';

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {/* Central atom */}
      <mesh>
        <sphereGeometry args={[0.4, 32, 32]} />
        <meshStandardMaterial 
          color={atomColor}
          emissive={glowColor}
          emissiveIntensity={0.5}
          transparent
          opacity={0.85}
          roughness={0.2}
          metalness={0.3}
        />
      </mesh>
      
      {/* Surrounding atoms in tetrahedral arrangement */}
      {[
        [1.2, 0.8, 0],
        [-1.0, 0.6, 0.8],
        [0.3, -1.2, 0.5],
        [-0.5, 0.3, -1.1],
        [0.8, -0.3, -0.9],
        [-1.1, -0.7, -0.3],
      ].map((pos, i) => (
        <group key={i}>
          {/* Atom */}
          <mesh position={pos}>
            <sphereGeometry args={[0.2, 24, 24]} />
            <meshStandardMaterial 
              color={i % 2 === 0 ? '#69f0ae' : '#b2ff59'}
              emissive={i % 2 === 0 ? '#69f0ae' : '#b2ff59'}
              emissiveIntensity={0.3}
              transparent
              opacity={0.8}
              roughness={0.3}
              metalness={0.2}
            />
          </mesh>
          {/* Bond (cylinder connecting to center) */}
          <Bond start={[0, 0, 0]} end={pos} />
        </group>
      ))}
    </group>
  );
}

/* Bond connector between two points */
function Bond({ start, end }) {
  const ref = useRef();
  
  const midPoint = useMemo(() => [
    (start[0] + end[0]) / 2,
    (start[1] + end[1]) / 2,
    (start[2] + end[2]) / 2,
  ], [start, end]);

  const length = useMemo(() => {
    return Math.sqrt(
      (end[0] - start[0]) ** 2 +
      (end[1] - start[1]) ** 2 +
      (end[2] - start[2]) ** 2
    );
  }, [start, end]);

  const rotation = useMemo(() => {
    const direction = new THREE.Vector3(
      end[0] - start[0],
      end[1] - start[1],
      end[2] - start[2]
    ).normalize();
    const quaternion = new THREE.Quaternion();
    quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction);
    const euler = new THREE.Euler().setFromQuaternion(quaternion);
    return [euler.x, euler.y, euler.z];
  }, [start, end]);

  return (
    <mesh position={midPoint} rotation={rotation}>
      <cylinderGeometry args={[0.03, 0.03, length, 8]} />
      <meshStandardMaterial
        color="#1b5e20"
        emissive="#00e676"
        emissiveIntensity={0.15}
        transparent
        opacity={0.5}
      />
    </mesh>
  );
}

/* ================================================================
   DNA HELIX — Double-helix structure rotating in background
   ================================================================ */

function DNAHelix({ position = [0, 0, 0], scale = 1 }) {
  const groupRef = useRef();
  const strandCount = 30;

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.15;
  });

  const strands = useMemo(() => {
    const result = [];
    for (let i = 0; i < strandCount; i++) {
      const t = (i / strandCount) * Math.PI * 4;
      const y = (i / strandCount) * 8 - 4;
      result.push({
        pos1: [Math.cos(t) * 1.5, y, Math.sin(t) * 1.5],
        pos2: [Math.cos(t + Math.PI) * 1.5, y, Math.sin(t + Math.PI) * 1.5],
      });
    }
    return result;
  }, [strandCount]);

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {strands.map((strand, i) => (
        <group key={i}>
          <mesh position={strand.pos1}>
            <sphereGeometry args={[0.12, 16, 16]} />
            <meshStandardMaterial
              color="#00e676"
              emissive="#00e676"
              emissiveIntensity={0.4}
              transparent
              opacity={0.7}
            />
          </mesh>
          <mesh position={strand.pos2}>
            <sphereGeometry args={[0.12, 16, 16]} />
            <meshStandardMaterial
              color="#69f0ae"
              emissive="#69f0ae"
              emissiveIntensity={0.3}
              transparent
              opacity={0.6}
            />
          </mesh>
          {/* Cross-bar connecting the two strands */}
          {i % 3 === 0 && <Bond start={strand.pos1} end={strand.pos2} />}
        </group>
      ))}
    </group>
  );
}

/* ================================================================
   FLOATING RINGS — Ethereal, slowly spinning torus rings
   ================================================================ */

function FloatingRing({ position, color = '#00e676', size = 2, speed = 0.3 }) {
  const ref = useRef();

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.rotation.x = t * speed;
    ref.current.rotation.z = t * speed * 0.5;
    ref.current.position.y = position[1] + Math.sin(t * 0.4) * 0.3;
  });

  return (
    <mesh ref={ref} position={position}>
      <torusGeometry args={[size, 0.02, 16, 100]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.6}
        transparent
        opacity={0.35}
      />
    </mesh>
  );
}

/* ================================================================
   MAIN SCENE — Compose everything together
   ================================================================ */

export default function Scene({ theme, scrollProgress }) {
  const cameraGroupRef = useRef();

  useFrame((state) => {
    // Scroll-tied camera flight path
    const scrollVal = scrollProgress ? scrollProgress.get() : 0;
    
    let targetX = 0;
    let targetY = 0;
    let targetZ = 6;
    
    // Mouse parallax offsets
    const mouseX = state.pointer.x * 1.5;
    const mouseY = state.pointer.y * 1.0;

    if (scrollVal < 0.2) {
      // Stage 1: Hero - centered
      targetX = mouseX;
      targetY = mouseY;
      targetZ = 6;
    } else if (scrollVal < 0.45) {
      // Stage 2: Stats / About - pan left to look at DNA Helix
      targetX = -3.5 + mouseX;
      targetY = 0.5 + mouseY;
      targetZ = 5.5;
    } else if (scrollVal < 0.75) {
      // Stage 3: Products / R&D - pan right to look at floating Molecule
      targetX = 4.0 + mouseX;
      targetY = -0.5 + mouseY;
      targetZ = 6.0;
    } else {
      // Stage 4: Sustainability / Footer - fly up and look down
      targetX = mouseX;
      targetY = -3.0 + mouseY;
      targetZ = 9.0;
    }

    // Smoothly interpolate position
    state.camera.position.x += (targetX - state.camera.position.x) * 0.04;
    state.camera.position.y += (targetY - state.camera.position.y) * 0.04;
    state.camera.position.z += (targetZ - state.camera.position.z) * 0.04;

    // Camera lookAt
    const lookTarget = new THREE.Vector3(targetX * 0.15, targetY * 0.15, 0);
    state.camera.lookAt(lookTarget);

    // Minor rotation in camera group for extra depth
    if (cameraGroupRef.current) {
      cameraGroupRef.current.rotation.y = scrollVal * 0.5;
    }
  });

  return (
    <>
      {/* Ambient fill */}
      <ambientLight intensity={theme === 'dark' ? 0.25 : 0.85} color="#ffffff" />
      
      {/* Key light */}
      <directionalLight
        position={[5, 5, 5]}
        intensity={0.6}
        color="#00e676"
      />
      
      {/* Back rim light */}
      <pointLight
        position={[-8, 3, -8]}
        intensity={theme === 'dark' ? 3 : 1.5}
        color="#004d40"
        distance={30}
      />

      <group ref={cameraGroupRef}>
        {/* Main particle field */}
        <ParticleField count={2500} />

        {/* Floating molecules */}
        <FloatingMolecule position={[5, 1, -3]} scale={0.8} rotationSpeed={0.2} />
        <FloatingMolecule position={[-6, -1, -5]} scale={0.6} rotationSpeed={-0.15} />
        <FloatingMolecule position={[3, -2, -8]} scale={0.5} rotationSpeed={0.25} />

        {/* DNA Helix */}
        <DNAHelix position={[-3, 0, -6]} scale={0.7} />

        {/* Ethereal rings */}
        <FloatingRing position={[4, 2, -4]} size={1.5} speed={0.2} />
        <FloatingRing position={[-5, -1, -7]} color="#69f0ae" size={2.5} speed={-0.15} />
        <FloatingRing position={[0, 3, -10]} color="#b2ff59" size={3} speed={0.1} />
      </group>

      {/* Fog for depth */}
      <fog attach="fog" args={[theme === 'dark' ? '#050a15' : '#ffffff', 5, 20]} />
    </>
  );
}
