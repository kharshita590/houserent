import { Link } from 'react-router-dom';
import { FiDroplet, FiMapPin, FiHeart } from 'react-icons/fi';
import { MdBed } from 'react-icons/md';
import { MdSquareFoot } from 'react-icons/md';

const PLACEHOLDER_IMAGES = [
  'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&q=80',
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80',
  'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=600&q=80',
  'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80',
  'https://images.unsplash.com/photo-1599427303058-f04cbcf4756f?w=600&q=80',
];

export default function PropertyCard({ property, index = 0 }) {
  const img = property.images?.[0] || PLACEHOLDER_IMAGES[index % PLACEHOLDER_IMAGES.length];

  return (
    <Link to={`/properties/${property._id}`} style={{ textDecoration: 'none' }}>
      <div className="card fade-in" style={{ animationDelay: `${index * 0.05}s`, cursor: 'pointer' }}>
        {/* Image */}
        <div style={{ position: 'relative', height: '210px', overflow: 'hidden' }}>
          <img src={img} alt={property.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }}
            onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
            onMouseLeave={e => e.target.style.transform = 'scale(1)'}
            onError={e => { e.target.src = PLACEHOLDER_IMAGES[0]; }}
          />
          <div style={{ position: 'absolute', top: 12, left: 12 }}>
            <span style={{
              background: 'white', color: 'var(--terracotta)', padding: '4px 10px',
              borderRadius: '50px', fontSize: '0.75rem', fontWeight: 600,
              textTransform: 'capitalize', boxShadow: 'var(--shadow-sm)'
            }}>{property.type}</span>
          </div>
          <button
            onClick={e => e.preventDefault()}
            style={{
              position: 'absolute', top: 12, right: 12, width: 34, height: 34,
              background: 'white', border: 'none', borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', boxShadow: 'var(--shadow-sm)'
            }}>
            <FiHeart size={15} color="#9A9A9A" />
          </button>
        </div>

        {/* Content */}
        <div style={{ padding: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8, marginBottom: 8 }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '1.05rem', color: 'var(--charcoal)', lineHeight: 1.3, flex: 1 }}>
              {property.title}
            </h3>
            <div style={{ textAlign: 'right', flexShrink: 0 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 700, color: 'var(--terracotta)' }}>
                ₹{property.price?.toLocaleString()}
              </div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>/{property.priceType || 'month'}</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 14, color: 'var(--text-muted)', fontSize: '0.8rem' }}>
            <FiMapPin size={12} />
            <span>{property.location?.city}, {property.location?.state}</span>
          </div>

          <div style={{ display: 'flex', gap: 16, borderTop: '1px solid var(--border)', paddingTop: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
            <MdBed size={14} /> {property.features?.bedrooms} bd
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
              <FiDroplet size={14} /> {property.features?.bathrooms} ba
            </div>
            {property.features?.area && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
                <MdSquareFoot size={14} /> {property.features.area} sqft
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
