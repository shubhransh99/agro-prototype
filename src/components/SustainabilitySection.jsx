import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Droplets, Sun } from 'lucide-react';

export default function SustainabilitySection({ theme }) {
  const containerBg = theme === 'dark'
    ? 'linear-gradient(180deg, #050a15 0%, #051610 100%)'
    : 'linear-gradient(180deg, #ffffff 0%, #eaf5eb 100%)';

  const cardBg = theme === 'dark' ? 'rgba(255, 255, 255, 0.02)' : 'rgba(255, 255, 255, 0.75)';
  const cardBorder = theme === 'dark' ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 134, 78, 0.1)';
  const hoverBg = theme === 'dark' ? 'rgba(255, 255, 255, 0.04)' : 'rgba(255, 255, 255, 0.95)';
  const hoverBorder = theme === 'dark' ? 'rgba(0, 230, 118, 0.3)' : 'rgba(0, 134, 78, 0.3)';
  const hoverShadow = (glow) => theme === 'dark' ? `0 20px 40px -5px ${glow}` : `0 20px 40px -10px ${glow}`;
  
  const metricBorder = theme === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)';
  const iconBorder = theme === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.04)';

  return (
    <section id="sustainability" className="section" style={{ background: containerBg }}>
      <div className="container">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ textAlign: 'center', marginBottom: '4.5rem' }}
        >
          <span className="section-label">Sustainability</span>
          <h2 className="section-title" style={{ maxWidth: '620px', margin: '0 auto 1.25rem' }}>
            Committed to a Greener Tomorrow
          </h2>
          <p className="section-desc" style={{ margin: '0 auto', textAlign: 'center' }}>
            Our ESG framework ensures that every product, every process, and every partnership 
            contributes to a sustainable agricultural ecosystem.
          </p>
        </motion.div>

        {/* ESG Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {[
            {
              icon: <Leaf size={30} />,
              title: 'Environmental Stewardship',
              desc: 'Reducing carbon footprint across manufacturing, promoting integrated pest management, and developing bio-rational products.',
              metric: '30%',
              metricLabel: 'Reduction in water usage',
              glow: 'rgba(0, 230, 118, 0.15)'
            },
            {
              icon: <Droplets size={30} />,
              title: 'Water Conservation',
              desc: 'Pioneering water-efficient formulations and drip-compatible products that help farmers conserve precious water resources.',
              metric: '15K',
              metricLabel: 'Hectares under drip advisory',
              glow: 'rgba(59, 130, 246, 0.15)'
            },
            {
              icon: <Sun size={30} />,
              title: 'Clean Energy',
              desc: 'Transitioning manufacturing facilities to renewable energy sources and implementing energy-efficient production processes.',
              metric: '40%',
              metricLabel: 'Renewable energy share',
              glow: 'rgba(245, 158, 11, 0.15)'
            }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              data-cursor="view"
              style={{
                background: cardBg,
                borderRadius: '24px',
                padding: '3rem 2.25rem',
                border: `1px solid ${cardBorder}`,
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = hoverBorder;
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.background = hoverBg;
                e.currentTarget.style.boxShadow = hoverShadow(item.glow);
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = cardBorder;
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.background = cardBg;
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {/* Metric backglow */}
              <div style={{
                position: 'absolute',
                bottom: '-20px', right: '-20px',
                width: '100px', height: '100px',
                borderRadius: '50%',
                background: `radial-gradient(circle, ${item.glow} 0%, transparent 70%)`,
                pointerEvents: 'none',
                zIndex: 0
              }} />

              {/* Icon */}
              <div style={{
                width: '54px', height: '54px', borderRadius: '12px',
                background: theme === 'dark' ? 'rgba(255, 255, 255, 0.03)' : 'rgba(0, 0, 0, 0.02)', color: 'var(--color-primary)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '1.75rem',
                border: `1px solid ${iconBorder}`
              }}>
                {item.icon}
              </div>

              {/* Card Title */}
              <h3 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '0.75rem', color: 'var(--color-text)', fontFamily: 'var(--font-display)' }}>
                {item.title}
              </h3>
              
              {/* Card Copy */}
              <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', lineHeight: 1.6, marginBottom: '2rem' }}>
                {item.desc}
              </p>

              {/* Metric block */}
              <div style={{ borderTop: `1px solid ${metricBorder}`, paddingTop: '1.25rem', position: 'relative', zIndex: 1 }}>
                <span className="gradient-text" style={{ fontSize: '2.2rem', fontWeight: 900, fontFamily: 'var(--font-display)' }}>
                  {item.metric}
                </span>
                <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: '0.25rem', fontWeight: 600, letterSpacing: '0.02em', textTransform: 'uppercase' }}>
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
