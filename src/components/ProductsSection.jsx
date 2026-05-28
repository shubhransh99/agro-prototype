import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Bug, Sprout, TestTube, Wind, ArrowRight } from 'lucide-react';

const categories = [
  { name: 'Insecticides', icon: <Bug size={28} />, desc: 'Targeted pest control that safeguards crops without harming beneficial organisms.', color: '#ef4444' },
  { name: 'Herbicides', icon: <Wind size={28} />, desc: 'Advanced weed management for clean, competitive crop growth.', color: '#f59e0b' },
  { name: 'Fungicides', icon: <Leaf size={28} />, desc: 'Broad-spectrum disease management protecting yield potential.', color: '#10b981' },
  { name: 'Biologicals', icon: <Sprout size={28} />, desc: 'Eco-friendly, naturally derived solutions for sustainable farming.', color: '#3b82f6' },
  { name: 'PGR', icon: <TestTube size={28} />, desc: 'Plant growth regulators that optimize crop architecture and yield.', color: '#8b5cf6' },
];

export default function ProductsSection() {
  return (
    <section id="products" className="section section-alt">
      <div className="container">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          style={{ marginBottom: '4rem' }}
        >
          <span className="section-label">Our Portfolio</span>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <h2 className="section-title">Crop Protection Solutions</h2>
              <p className="section-desc">
                A comprehensive range of high-quality agricultural inputs designed to maximize 
                farmer productivity across every crop and every season.
              </p>
            </div>
            <a href="#" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-primary)', fontWeight: 600, fontSize: '0.9rem', whiteSpace: 'nowrap' }}>
              View All Products <ArrowRight size={16} />
            </a>
          </div>
        </motion.div>

        {/* Product Grid */}
        <div className="product-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
          {categories.map((cat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              style={{
                background: '#fff',
                borderRadius: '12px',
                padding: '2rem 1.5rem',
                border: '1px solid var(--color-border)',
                cursor: 'pointer',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 12px 24px rgba(0,0,0,0.06)';
                e.currentTarget.style.borderColor = cat.color;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.borderColor = 'var(--color-border)';
              }}
            >
              {/* Top accent line */}
              <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '3px', background: cat.color, opacity: 0.8 }} />
              
              <div style={{
                width: '48px', height: '48px', borderRadius: '10px',
                background: `${cat.color}15`, color: cat.color,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '1.25rem'
              }}>
                {cat.icon}
              </div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--color-text)' }}>
                {cat.name}
              </h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', lineHeight: 1.6 }}>
                {cat.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
