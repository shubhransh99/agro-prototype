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

export default function StatsSection({ theme }) {
  const overlayBorder = theme === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.06)';
  
  const cardBg = theme === 'dark' ? 'rgba(255, 255, 255, 0.02)' : 'rgba(255, 255, 255, 0.7)';
  const cardBorder = theme === 'dark' ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.06)';
  const hoverBg = theme === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(255, 255, 255, 0.95)';
  const hoverBorder = theme === 'dark' ? 'rgba(0, 230, 118, 0.35)' : 'rgba(0, 134, 78, 0.25)';
  const cardShadow = theme === 'dark' ? 'none' : '0 10px 30px rgba(0,0,0,0.02)';
  const hoverShadow = theme === 'dark' ? '0 20px 40px rgba(0, 230, 118, 0.08)' : '0 20px 40px rgba(0, 134, 78, 0.05)';

  return (
    <section 
      id="stats" 
      className="section" 
      style={{ 
        background: theme === 'dark'
          ? 'linear-gradient(180deg, #050a15 0%, rgba(5,10,21,0.6) 100%)'
          : 'linear-gradient(180deg, #ffffff 0%, rgba(248,250,252,0.6) 100%)', 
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
        background: overlayBorder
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
                background: cardBg,
                border: `1px solid ${cardBorder}`,
                borderRadius: '24px',
                padding: '2.5rem 1.75rem',
                textAlign: 'center',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                boxShadow: cardShadow,
                transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = hoverBorder;
                e.currentTarget.style.background = hoverBg;
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = hoverShadow;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = cardBorder;
                e.currentTarget.style.background = cardBg;
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = cardShadow;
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
