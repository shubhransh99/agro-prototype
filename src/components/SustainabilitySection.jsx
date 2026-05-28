import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Droplets, Sun } from 'lucide-react';

export default function SustainabilitySection() {
  return (
    <section id="sustainability" className="section" style={{ background: '#f0fdf4' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <span className="section-label">Sustainability</span>
          <h2 className="section-title" style={{ maxWidth: '600px', margin: '0 auto 1rem' }}>
            Committed to a Greener Tomorrow
          </h2>
          <p className="section-desc" style={{ margin: '0 auto', textAlign: 'center' }}>
            Our ESG framework ensures that every product, every process, and every partnership 
            contributes to a sustainable agricultural ecosystem.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {[
            {
              icon: <Leaf size={32} />,
              title: 'Environmental Stewardship',
              desc: 'Reducing carbon footprint across manufacturing, promoting integrated pest management, and developing bio-rational products.',
              metric: '30%',
              metricLabel: 'Reduction in water usage'
            },
            {
              icon: <Droplets size={32} />,
              title: 'Water Conservation',
              desc: 'Pioneering water-efficient formulations and drip-compatible products that help farmers conserve precious water resources.',
              metric: '15K',
              metricLabel: 'Hectares under drip advisory'
            },
            {
              icon: <Sun size={32} />,
              title: 'Clean Energy',
              desc: 'Transitioning manufacturing facilities to renewable energy sources and implementing energy-efficient production processes.',
              metric: '40%',
              metricLabel: 'Renewable energy share'
            }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              style={{
                background: '#fff',
                borderRadius: '16px',
                padding: '2.5rem 2rem',
                border: '1px solid rgba(0, 134, 78, 0.1)',
              }}
            >
              <div style={{
                width: '56px', height: '56px', borderRadius: '12px',
                background: 'var(--color-primary-light)', color: 'var(--color-primary)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '1.5rem'
              }}>
                {item.icon}
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--color-text)' }}>
                {item.title}
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                {item.desc}
              </p>
              <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '1rem' }}>
                <span style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--color-primary)', fontFamily: 'var(--font-display)' }}>
                  {item.metric}
                </span>
                <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: '0.25rem' }}>
                  {item.metricLabel}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
