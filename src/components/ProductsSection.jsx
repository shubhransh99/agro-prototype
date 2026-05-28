import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Bug, Sprout, TestTube, Wind, ArrowRight } from 'lucide-react';

const categories = [
  { name: 'Insecticides', icon: <Bug size={26} />, desc: 'Targeted pest control that safeguards crops without harming beneficial organisms.', color: '#ef4444' },
  { name: 'Herbicides', icon: <Wind size={26} />, desc: 'Advanced weed management for clean, competitive crop growth.', color: '#f59e0b' },
  { name: 'Fungicides', icon: <Leaf size={26} />, desc: 'Broad-spectrum disease management protecting yield potential.', color: '#10b981' },
  { name: 'Biologicals', icon: <Sprout size={26} />, desc: 'Eco-friendly, naturally derived solutions for sustainable farming.', color: '#3b82f6' },
  { name: 'PGR', icon: <TestTube size={26} />, desc: 'Plant growth regulators that optimize crop architecture and yield.', color: '#8b5cf6' },
];

export default function ProductsSection({ theme }) {
  const cardBg = theme === 'dark' ? 'rgba(255, 255, 255, 0.02)' : 'rgba(255, 255, 255, 0.7)';
  const cardBorder = theme === 'dark' ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.06)';
  const hoverBg = theme === 'dark' ? 'rgba(255, 255, 255, 0.04)' : 'rgba(255, 255, 255, 0.95)';
  const cardShadow = theme === 'dark' ? 'none' : '0 10px 30px rgba(0, 0, 0, 0.02)';
  const hoverShadow = (color) => theme === 'dark' ? `0 15px 35px -5px ${color}20` : `0 15px 35px -5px ${color}15`;

  return (
    <section id="products" className="section section-alt" style={{ background: theme === 'dark' ? '#050a15' : '#ffffff' }}>
      <div className="container">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ marginBottom: '4.5rem' }}
        >
          <span className="section-label">Our Portfolio</span>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem' }}>
            <div>
              <h2 className="section-title" style={{ marginBottom: '0.75rem' }}>Crop Protection Solutions</h2>
              <p className="section-desc">
                A comprehensive range of high-quality agricultural inputs designed to maximize 
                farmer productivity across every crop and every season.
              </p>
            </div>
            <a 
              href="#contact" 
              data-cursor="explore"
              style={{ 
                display: 'inline-flex', 
                alignItems: 'center', 
                gap: '0.5rem', 
                color: 'var(--color-primary)', 
                fontWeight: 700, 
                fontSize: '0.95rem',
                whiteSpace: 'nowrap',
                transition: 'gap 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.gap = '0.75rem'}
              onMouseLeave={(e) => e.currentTarget.style.gap = '0.5rem'}
            >
              View All Products <ArrowRight size={18} />
            </a>
          </div>
        </motion.div>

        {/* Product Grid */}
        <div className="product-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
          {categories.map((cat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              data-cursor="view"
              style={{
                background: cardBg,
                borderRadius: '20px',
                padding: '2.5rem 1.75rem',
                border: `1px solid ${cardBorder}`,
                boxShadow: cardShadow,
                cursor: 'pointer',
                transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.borderColor = cat.color;
                e.currentTarget.style.boxShadow = hoverShadow(cat.color);
                e.currentTarget.style.background = hoverBg;
                const iconBox = e.currentTarget.querySelector('.icon-box');
                if (iconBox) iconBox.style.transform = 'scale(1.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = cardBorder;
                e.currentTarget.style.boxShadow = cardShadow;
                e.currentTarget.style.background = cardBg;
                const iconBox = e.currentTarget.querySelector('.icon-box');
                if (iconBox) iconBox.style.transform = 'scale(1)';
              }}
            >
              {/* Glowing card color accent bar at the top */}
              <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '3px', background: cat.color }} />
              
              {/* Backglow element (subtle radial gradient) */}
              <div style={{
                position: 'absolute',
                top: '-40px', right: '-40px',
                width: '120px', height: '120px',
                borderRadius: '50%',
                background: `radial-gradient(circle, ${cat.color}15 0%, transparent 70%)`,
                pointerEvents: 'none',
                zIndex: 0
              }} />

              <div 
                className="icon-box"
                style={{
                  width: '52px', height: '52px', borderRadius: '12px',
                  background: theme === 'dark' ? `${cat.color}15` : `${cat.color}08`, color: cat.color,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: '1.5rem',
                  zIndex: 1,
                  position: 'relative',
                  transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
                }}
              >
                {cat.icon}
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.75rem', color: 'var(--color-text)', zIndex: 1, position: 'relative', fontFamily: 'var(--font-display)' }}>
                {cat.name}
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', lineHeight: 1.6, zIndex: 1, position: 'relative' }}>
                {cat.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
