import React, { useState, useEffect, Suspense } from 'react';
import { useScroll } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsSection from './components/StatsSection';
import AboutSection from './components/AboutSection';
import ProductsSection from './components/ProductsSection';
import InnovationSection from './components/InnovationSection';
import SustainabilitySection from './components/SustainabilitySection';
import CinematicDivider from './components/CinematicDivider';
import ScrollSection from './components/ScrollSection';
import Footer from './components/Footer';
import Loader from './components/Loader';
import SunCursor from './components/SunCursor';
import Scene from './components/Scene';

function App() {
  const [loading, setLoading] = useState(true);
  const { scrollYProgress } = useScroll();

  // Lock scroll while loading
  useEffect(() => {
    if (loading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [loading]);

  return (
    <>
      <Loader onComplete={() => setLoading(false)} />
      <SunCursor />
      
      {/* Background 3D Scene Canvas */}
      {!loading && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          zIndex: 0,
          pointerEvents: 'none',
          background: '#050a15'
        }}>
          <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
            <Suspense fallback={null}>
              <Scene scrollProgress={scrollYProgress} />
            </Suspense>
          </Canvas>
        </div>
      )}

      {/* Main content overlays the 3D scene */}
      <div style={{ 
        opacity: loading ? 0 : 1, 
        transition: 'opacity 0.8s ease',
        position: 'relative',
        zIndex: 5,
        pointerEvents: 'auto'
      }}>
        <Navbar />
        <Hero />
        <StatsSection />
        <AboutSection />
        <ProductsSection />
        <InnovationSection />
        <SustainabilitySection />
        <CinematicDivider />
        <ScrollSection />
        <Footer />
      </div>
    </>
  );
}

export default App;
