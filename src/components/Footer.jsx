import React from 'react';

const footerLinks = {
  'Company': ['About Us', 'Leadership', 'Careers', 'CSR Initiatives', 'Contact'],
  'Products': ['Insecticides', 'Herbicides', 'Fungicides', 'Biologicals', 'PGR'],
  'Innovation': ['R&D Centers', 'Partnerships', 'Patents', 'Digital Farming'],
  'Investors': ['Annual Report', 'Financial Results', 'Corporate Governance', 'Stock Info'],
};

export default function Footer() {
  return (
    <footer style={{ background: '#020617', borderTop: '1px solid rgba(255, 255, 255, 0.05)', color: '#fff', padding: '4rem 2rem 2rem' }}>
      <div className="container">
        
        {/* Top Row */}
        <div className="footer-grid" style={{ display: 'grid', gridTemplateColumns: '1.5fr repeat(4, 1fr)', gap: '3rem', marginBottom: '3rem' }}>
          
          {/* Brand Column */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '6px', background: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ color: '#fff', fontWeight: 800, fontSize: '1rem', fontFamily: 'var(--font-display)' }}>W</span>
              </div>
              <span style={{ fontSize: '1.15rem', fontWeight: 700, fontFamily: 'var(--font-display)' }}>Willowood</span>
            </div>
            <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.7, maxWidth: '280px' }}>
              One of India's leading agrochemical companies, committed to empowering farmers 
              with innovative and sustainable crop protection solutions.
            </p>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 style={{ fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '1rem', color: 'rgba(255,255,255,0.6)' }}>
                {title}
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {links.map((link) => (
                  <a key={link} href="#" style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.45)', transition: 'color 0.2s' }}
                    onMouseEnter={(e) => e.target.style.color = '#fff'}
                    onMouseLeave={(e) => e.target.style.color = 'rgba(255,255,255,0.45)'}
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.35)' }}>
            &copy; {new Date().getFullYear()} Willowood Agritech Ltd. All rights reserved. This is a design prototype.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            {['Privacy Policy', 'Terms of Use', 'Sitemap'].map((link) => (
              <a key={link} href="#" style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.35)' }}
                onMouseEnter={(e) => e.target.style.color = '#fff'}
                onMouseLeave={(e) => e.target.style.color = 'rgba(255,255,255,0.35)'}
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
