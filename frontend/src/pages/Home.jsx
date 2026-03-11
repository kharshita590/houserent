import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FiSearch, FiMapPin, FiHome, FiTrendingUp, FiShield, FiStar } from 'react-icons/fi';

const HERO_STATS = [
  { value: '10K+', label: 'Properties Listed' },
  { value: '50K+', label: 'Happy Tenants' },
  { value: '200+', label: 'Cities Covered' },
];

const FEATURES = [
  { icon: FiSearch, title: 'Smart Search', desc: 'Advanced filters for location, price, type, and amenities to find exactly what you need.' },
  { icon: FiShield, title: 'Verified Listings', desc: 'Every property is reviewed by our team before going live to ensure accuracy.' },
  { icon: FiTrendingUp, title: 'Market Insights', desc: 'Real-time data and trends to help you make informed rental decisions.' },
];

const PROPERTY_TYPES = [
  { label: 'Apartment', value: 'apartment', emoji: '🏢' },
  { label: 'House', value: 'house', emoji: '🏡' },
  { label: 'Villa', value: 'villa', emoji: '🏰' },
  { label: 'Studio', value: 'studio', emoji: '🏠' },
  { label: 'Condo', value: 'condo', emoji: '🏗️' },
  { label: 'Townhouse', value: 'townhouse', emoji: '🏘️' },
];

export default function Home() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/properties?search=${encodeURIComponent(search)}`);
  };

  return (
    <div>
      {/* Hero */}
      <section style={{
        background: 'linear-gradient(135deg, var(--charcoal) 0%, #3D2B1F 100%)',
        padding: 'clamp(60px, 10vw, 120px) 0',
        position: 'relative', overflow: 'hidden'
      }}>
        {/* Decorative circles */}
        <div style={{ position: 'absolute', top: -80, right: -80, width: 400, height: 400, borderRadius: '50%', background: 'rgba(197,96,58,0.12)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: -100, left: '20%', width: 300, height: 300, borderRadius: '50%', background: 'rgba(122,158,126,0.08)', pointerEvents: 'none' }} />

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ maxWidth: 660, margin: '0 auto', textAlign: 'center' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(197,96,58,0.2)', border: '1px solid rgba(197,96,58,0.3)', color: 'var(--terracotta-light)', padding: '6px 16px', borderRadius: '50px', fontSize: '0.8rem', marginBottom: 24 }}>
              <FiStar size={12} /> India's Most Trusted Rental Platform
            </div>
            <h1 style={{ color: 'white', marginBottom: 20, fontStyle: 'italic' }}>
              Find Your Perfect<br />
              <span style={{ color: 'var(--terracotta-light)', fontStyle: 'normal' }}>Place to Call Home</span>
            </h1>
            <p style={{ color: '#B0A8A0', fontSize: '1.05rem', marginBottom: 40, maxWidth: 500, margin: '0 auto 40px' }}>
              Discover thousands of verified rental properties. Search by location, budget, and lifestyle preferences.
            </p>

            {/* Search bar */}
            <form onSubmit={handleSearch} style={{ display: 'flex', gap: 0, background: 'white', borderRadius: '50px', padding: '6px 6px 6px 20px', boxShadow: '0 8px 32px rgba(0,0,0,0.3)', maxWidth: 540, margin: '0 auto 48px' }}>
              <FiMapPin style={{ alignSelf: 'center', color: 'var(--terracotta)', flexShrink: 0 }} />
              <input value={search} onChange={e => setSearch(e.target.value)}
                placeholder="City, area, or property name..."
                style={{ flex: 1, border: 'none', outline: 'none', padding: '10px 12px', fontFamily: 'var(--font-body)', fontSize: '0.9rem', background: 'transparent' }}
              />
              <button type="submit" className="btn btn-primary btn-sm">
                <FiSearch size={15} /> Search
              </button>
            </form>

            {/* Stats */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: 40, flexWrap: 'wrap' }}>
              {HERO_STATS.map(s => (
                <div key={s.label} style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 700, color: 'white' }}>{s.value}</div>
                  <div style={{ fontSize: '0.8rem', color: '#9A9A9A' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Property Types */}
      <section style={{ padding: '70px 0', background: 'var(--warm-white)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <h2>Browse by Property Type</h2>
            <p>Find the right kind of home for your lifestyle</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 16 }}>
            {PROPERTY_TYPES.map(type => (
              <Link key={type.value} to={`/properties?type=${type.value}`}
                style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10,
                  padding: '24px 16px', background: 'white', borderRadius: '16px',
                  border: '1.5px solid var(--border)', transition: 'all var(--transition)',
                  textDecoration: 'none', color: 'var(--text-primary)'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'var(--terracotta)';
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'var(--border)';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}>
                <span style={{ fontSize: '2rem' }}>{type.emoji}</span>
                <span style={{ fontWeight: 500, fontSize: '0.875rem' }}>{type.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '70px 0', background: 'var(--cream)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 50 }}>
            <h2>Why Choose HouseHunt</h2>
            <p>Built for a seamless rental experience from start to finish</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <div key={title} style={{
                padding: 32, background: 'white', borderRadius: 20,
                border: '1px solid var(--border)', transition: 'all var(--transition)'
              }}
                onMouseEnter={e => { e.currentTarget.style.boxShadow = 'var(--shadow-md)'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
                onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateY(0)'; }}>
                <div style={{ width: 48, height: 48, background: 'var(--terracotta-pale)', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
                  <Icon size={22} color="var(--terracotta)" />
                </div>
                <h3 style={{ marginBottom: 10, fontSize: '1.1rem' }}>{title}</h3>
                <p style={{ fontSize: '0.875rem', lineHeight: 1.7 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 0', background: 'var(--terracotta)', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ color: 'white', marginBottom: 16 }}>Ready to List Your Property?</h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: 32, fontSize: '1.05rem' }}>
            Join thousands of landlords who trust HouseHunt to find quality tenants.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/register" className="btn btn-dark btn-lg">Get Started Free</Link>
            <Link to="/properties" className="btn btn-lg" style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '1.5px solid rgba(255,255,255,0.3)' }}>
              Browse Listings
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
