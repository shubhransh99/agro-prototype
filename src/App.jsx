import React, { useState, useEffect } from 'react';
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

function App() {
  const [loading, setLoading] = useState(true);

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
      <div style={{ opacity: loading ? 0 : 1, transition: 'opacity 0.8s ease' }}>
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
