import React, { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';

function AnimatedCounter({ end, suffix = '', duration = 2.5 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const increment = end / (duration * 60);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [isInView, end, duration]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

const stats = [
  { value: 100, suffix: '+', label: 'Formulations', desc: 'Across herbicides, insecticides, & fungicides' },
  { value: 10, suffix: 'M+', label: 'Farmers Reached', desc: 'Pan-India agricultural training & distribution' },
  { value: 1800, suffix: ' Cr+', label: 'Revenue FY25', desc: 'Robust financial performance & growth' },
  { value: 40, suffix: '+', label: 'Years of Legacy', desc: 'Providing science-driven crop protection' },
];

export default function StatsSection() {
  return (
    <section 
      id="stats" 
      className="section" 
      style={{ 
        background: 'linear-gradient(180deg, #050a15 0%, rgba(5,10,21,0.6) 100%)', 
        padding: '6rem 2rem', 
        position: 'relative' 
      }}
    >
      {/* Subtle top border line to divide Hero sticky view and Stats */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: '8%',
        right: '8%',
        height: '1px',
        background: 'rgba(255, 255, 255, 0.05)'
      }} />

      <div className="container">
        <div 
          className="stats-grid" 
          style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(4, 1fr)', 
            gap: '1.5rem' 
          }}
        >
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              data-cursor="grow"
              style={{
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid rgba(255, 255, 255, 0.04)',
                borderRadius: '24px',
                padding: '2.5rem 1.75rem',
                textAlign: 'center',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(0, 230, 118, 0.35)';
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(0, 230, 118, 0.08)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.04)';
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {/* Ticker / Animated number */}
              <div 
                className="stat-number gradient-text" 
                style={{ 
                  fontSize: '3rem', 
                  fontWeight: 900, 
                  fontFamily: 'var(--font-display)', 
                  lineHeight: 1.1, 
                  marginBottom: '0.75rem',
                  display: 'inline-block',
                }}
              >
                <AnimatedCounter end={stat.value} suffix={stat.suffix} />
              </div>
              
              {/* Label */}
              <div style={{ 
                fontSize: '1rem', 
                fontWeight: 800, 
                color: '#ffffff', 
                marginBottom: '0.5rem',
                letterSpacing: '0.02em',
                fontFamily: 'var(--font-display)' 
              }}>
                {stat.label}
              </div>
              
              {/* Description */}
              <div style={{ 
                fontSize: '0.85rem', 
                color: 'var(--color-text-muted)', 
                lineHeight: 1.5 
              }}>
                {stat.desc}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
