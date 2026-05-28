import React, { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';

function AnimatedCounter({ end, suffix = '', duration = 2 }) {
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
  { value: 85, suffix: '+', label: 'Products Registered', desc: 'Across crop protection categories' },
  { value: 6000, suffix: '+', label: 'Farmers Reached', desc: 'Pan-India distribution network' },
  { value: 1750, suffix: ' Cr', label: 'Revenue FY24', desc: 'Consistent year-over-year growth' },
  { value: 35, suffix: '+', label: 'Years of Legacy', desc: 'Trusted partner in Indian agriculture' },
];

export default function StatsSection() {
  return (
    <section id="stats" className="section" style={{ background: '#f8fafc', padding: '6rem 2rem', position: 'relative' }}>
      <div className="container">
        <div 
          className="stats-grid" 
          style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(4, 1fr)', 
            gap: '2rem' 
          }}
        >
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              style={{
                background: '#ffffff',
                border: 'none',
                borderRadius: '20px',
                padding: '3rem 2.25rem',
                textAlign: 'center',
                boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.05)',
                cursor: 'pointer',
                transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-12px) scale(1.02)';
                e.currentTarget.style.boxShadow = '0 25px 50px -12px rgba(0, 0, 0, 0.12), 0 12px 20px -8px rgba(0, 134, 78, 0.2)';
                const numEl = e.currentTarget.querySelector('.stat-number');
                if (numEl) numEl.style.transform = 'scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = '0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.05)';
                const numEl = e.currentTarget.querySelector('.stat-number');
                if (numEl) numEl.style.transform = 'scale(1)';
              }}
            >
              {/* Animated number with gradient and scale transition */}
              <div 
                className="stat-number gradient-text" 
                style={{ 
                  fontSize: '3.5rem', 
                  fontWeight: 800, 
                  fontFamily: 'var(--font-display)', 
                  lineHeight: 1.1, 
                  marginBottom: '0.75rem',
                  display: 'inline-block',
                  transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
                }}
              >
                <AnimatedCounter end={stat.value} suffix={stat.suffix} />
              </div>
              
              {/* Label */}
              <div style={{ 
                fontSize: '1.1rem', 
                fontWeight: 700, 
                color: 'var(--color-text)', 
                marginBottom: '0.5rem',
                fontFamily: 'var(--font-display)' 
              }}>
                {stat.label}
              </div>
              
              {/* Description */}
              <div style={{ 
                fontSize: '0.875rem', 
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
