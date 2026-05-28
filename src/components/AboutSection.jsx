import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="about-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
          
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{ borderRadius: '16px', overflow: 'hidden', position: 'relative' }}
          >
            <img 
              src="/farmer_field.png" 
              alt="Indian farmer in field" 
              style={{ width: '100%', height: '450px', objectFit: 'cover', display: 'block' }} 
            />
            {/* Accent bar */}
            <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '4px', background: 'var(--color-primary)' }} />
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          >
            <span className="section-label">About Willowood</span>
            <h2 className="section-title">A Legacy of Trust in Indian Agriculture</h2>
            <p className="section-desc" style={{ marginBottom: '1.5rem' }}>
              For over three decades, Willowood Agritech has been at the forefront of India's agricultural 
              revolution. We develop, manufacture, and market a wide range of crop protection products 
              that empower farmers with the tools they need to protect their livelihoods and feed the nation.
            </p>
            <p className="section-desc" style={{ marginBottom: '2rem' }}>
              Our commitment extends beyond products — we invest deeply in farmer education, 
              sustainable practices, and cutting-edge R&D to ensure that Indian agriculture 
              remains resilient and productive for generations to come.
            </p>
            <a href="#" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-primary)', fontWeight: 600, fontSize: '0.95rem' }}>
              Learn More About Us <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
