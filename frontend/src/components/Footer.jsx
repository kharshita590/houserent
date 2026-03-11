import { Link } from 'react-router-dom';
import { FiHome, FiMail, FiPhone } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer style={{ background: 'var(--charcoal)', color: 'white', padding: '60px 0 30px' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 40, marginBottom: 40 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{ width: 36, height: 36, background: 'var(--terracotta)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <FiHome color="white" size={18} />
              </div>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.3rem' }}>
                House<span style={{ color: 'var(--terracotta-light)' }}>Hunt</span>
              </span>
            </div>
            <p style={{ color: '#9A9A9A', fontSize: '0.875rem', lineHeight: 1.7, maxWidth: 240 }}>
              Revolutionizing how people find their perfect home through transparent, accessible listings.
            </p>
          </div>
          <div>
            <h4 style={{ marginBottom: 16, fontSize: '0.9rem', fontWeight: 600, fontFamily: 'var(--font-body)', letterSpacing: '0.05em', textTransform: 'uppercase', color: '#9A9A9A' }}>Explore</h4>
            {[['Browse Properties', '/properties'], ['List Property', '/add-property'], ['Sign Up', '/register']].map(([label, path]) => (
              <Link key={path} to={path} style={{ display: 'block', color: '#D0D0D0', fontSize: '0.875rem', marginBottom: 8, transition: 'color var(--transition)' }}
                onMouseEnter={e => e.target.style.color = 'var(--terracotta-light)'}
                onMouseLeave={e => e.target.style.color = '#D0D0D0'}>
                {label}
              </Link>
            ))}
          </div>
          <div>
            <h4 style={{ marginBottom: 16, fontSize: '0.9rem', fontWeight: 600, fontFamily: 'var(--font-body)', letterSpacing: '0.05em', textTransform: 'uppercase', color: '#9A9A9A' }}>Contact</h4>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#D0D0D0', fontSize: '0.875rem', marginBottom: 8 }}>
              <FiMail size={14} /> support@househunt.in
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#D0D0D0', fontSize: '0.875rem' }}>
              <FiPhone size={14} /> +91 98765 43210
            </div>
          </div>
        </div>
        <div style={{ borderTop: '1px solid #3A3A3A', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ color: '#6B6B6B', fontSize: '0.8rem' }}>© 2024 HouseHunt. All rights reserved.</p>
          <p style={{ color: '#6B6B6B', fontSize: '0.8rem' }}>Built with MERN Stack</p>
        </div>
      </div>
    </footer>
  );
}
