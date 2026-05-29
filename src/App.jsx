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
  const [theme, setTheme] = useState('dark');
  const { scrollYProgress } = useScroll();

  // Sync theme attribute to HTML tag
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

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
          width: '100%',
          height: '100vh',
          zIndex: 0,
          pointerEvents: 'none',
          background: theme === 'dark' ? '#050a15' : '#ffffff',
          transition: 'background-color 0.4s ease'
        }}>
          <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
            <Suspense fallback={null}>
              <Scene theme={theme} scrollProgress={scrollYProgress} />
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
        pointerEvents: 'auto',
        width: '100%',
        overflowX: 'hidden'
      }}>
        <Navbar theme={theme} setTheme={setTheme} />
        <Hero theme={theme} />
        <StatsSection theme={theme} />
        <AboutSection theme={theme} />
        <ProductsSection theme={theme} />
        <InnovationSection theme={theme} />
        <SustainabilitySection theme={theme} />
        <CinematicDivider theme={theme} />
        <ScrollSection theme={theme} />
        <Footer theme={theme} />
      </div>
    </>
  );
}

export default App;
