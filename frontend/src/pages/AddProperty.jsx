import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import toast from 'react-hot-toast';

const AMENITIES_LIST = ['WiFi', 'AC', 'Gym', 'Swimming Pool', 'Security', 'Power Backup', 'Lift', 'CCTV', 'Gas Pipeline', 'Water 24/7', 'Balcony', 'Terrace'];

export default function AddProperty() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [selectedAmenities, setSelectedAmenities] = useState([]);
  const [imageInput, setImageInput] = useState('');
  const [images, setImages] = useState([]);
  const [form, setForm] = useState({
    title: '', description: '', type: 'apartment', price: '', priceType: 'monthly',
    location: { address: '', city: '', state: '', zipCode: '' },
    features: { bedrooms: 1, bathrooms: 1, area: '', furnished: false, parking: false, petFriendly: false }
  });

  const set = (field, value) => setForm(f => ({ ...f, [field]: value }));
  const setLoc = (f, v) => setForm(prev => ({ ...prev, location: { ...prev.location, [f]: v } }));
  const setFeat = (f, v) => setForm(prev => ({ ...prev, features: { ...prev.features, [f]: v } }));

  const toggleAmenity = (a) => setSelectedAmenities(prev => prev.includes(a) ? prev.filter(x => x !== a) : [...prev, a]);

  const addImage = () => {
    if (imageInput.trim()) { setImages(i => [...i, imageInput.trim()]); setImageInput(''); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/properties', { ...form, amenities: selectedAmenities, images });
      toast.success('Property submitted for review!');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit');
    } finally { setLoading(false); }
  };

  const Section = ({ title, children }) => (
    <div style={{ background: 'white', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', padding: '24px 28px', marginBottom: 20 }}>
      <h3 style={{ marginBottom: 20, paddingBottom: 12, borderBottom: '1px solid var(--border)' }}>{title}</h3>
      {children}
    </div>
  );

  const Grid = ({ children, cols = 2 }) => (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 16 }}>{children}</div>
  );

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: 800 }}>
        <h1 style={{ marginBottom: 8 }}>List a Property</h1>
        <p style={{ marginBottom: 32 }}>Your listing will be reviewed before going live</p>

        <form onSubmit={handleSubmit}>
          <Section title="Basic Information">
            <div className="form-group" style={{ marginBottom: 16 }}>
              <label className="form-label">Property Title *</label>
              <input className="form-input" required placeholder="e.g. Spacious 2BHK in Koramangala" value={form.title} onChange={e => set('title', e.target.value)} />
            </div>
            <Grid>
              <div className="form-group">
                <label className="form-label">Property Type *</label>
                <select className="form-select" value={form.type} onChange={e => set('type', e.target.value)}>
                  {['apartment','house','villa','studio','condo','townhouse'].map(t => <option key={t} value={t} style={{ textTransform: 'capitalize' }}>{t.charAt(0).toUpperCase()+t.slice(1)}</option>)}
                </select>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <div className="form-group" style={{ flex: 2 }}>
                  <label className="form-label">Rent Amount (₹) *</label>
                  <input className="form-input" type="number" required min="0" placeholder="25000" value={form.price} onChange={e => set('price', e.target.value)} />
                </div>
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">Per</label>
                  <select className="form-select" value={form.priceType} onChange={e => set('priceType', e.target.value)}>
                    <option value="monthly">Month</option>
                    <option value="weekly">Week</option>
                    <option value="daily">Day</option>
                  </select>
                </div>
              </div>
            </Grid>
            <div className="form-group" style={{ marginTop: 16 }}>
              <label className="form-label">Description *</label>
              <textarea className="form-textarea" required rows={4} placeholder="Describe the property, surroundings, nearby facilities..."
                value={form.description} onChange={e => set('description', e.target.value)} />
            </div>
          </Section>

          <Section title="Location">
            <div className="form-group" style={{ marginBottom: 16 }}>
              <label className="form-label">Street Address *</label>
              <input className="form-input" required placeholder="123 Main Street, Apt 4B" value={form.location.address} onChange={e => setLoc('address', e.target.value)} />
            </div>
            <Grid cols={3}>
              <div className="form-group">
                <label className="form-label">City *</label>
                <input className="form-input" required placeholder="Bangalore" value={form.location.city} onChange={e => setLoc('city', e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">State *</label>
                <input className="form-input" required placeholder="Karnataka" value={form.location.state} onChange={e => setLoc('state', e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">ZIP Code</label>
                <input className="form-input" placeholder="560001" value={form.location.zipCode} onChange={e => setLoc('zipCode', e.target.value)} />
              </div>
            </Grid>
          </Section>

          <Section title="Property Features">
            <Grid cols={3}>
              <div className="form-group">
                <label className="form-label">Bedrooms</label>
                <input className="form-input" type="number" min="0" max="20" value={form.features.bedrooms} onChange={e => setFeat('bedrooms', Number(e.target.value))} />
              </div>
              <div className="form-group">
                <label className="form-label">Bathrooms</label>
                <input className="form-input" type="number" min="0" max="20" value={form.features.bathrooms} onChange={e => setFeat('bathrooms', Number(e.target.value))} />
              </div>
              <div className="form-group">
                <label className="form-label">Area (sqft)</label>
                <input className="form-input" type="number" min="0" placeholder="900" value={form.features.area} onChange={e => setFeat('area', e.target.value)} />
              </div>
            </Grid>
            <div style={{ display: 'flex', gap: 24, marginTop: 16, flexWrap: 'wrap' }}>
              {[['furnished', 'Furnished'], ['parking', 'Parking Available'], ['petFriendly', 'Pet Friendly']].map(([field, label]) => (
                <label key={field} style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: '0.875rem', fontWeight: 500 }}>
                  <input type="checkbox" checked={form.features[field]} onChange={e => setFeat(field, e.target.checked)}
                    style={{ width: 16, height: 16, accentColor: 'var(--terracotta)' }} />
                  {label}
                </label>
              ))}
            </div>
          </Section>

          <Section title="Amenities">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {AMENITIES_LIST.map(a => (
                <button key={a} type="button" onClick={() => toggleAmenity(a)}
                  style={{
                    padding: '6px 14px', borderRadius: '50px', fontSize: '0.8rem', cursor: 'pointer', transition: 'all var(--transition)',
                    background: selectedAmenities.includes(a) ? 'var(--terracotta)' : 'var(--cream)',
                    color: selectedAmenities.includes(a) ? 'white' : 'var(--text-secondary)',
                    border: `1.5px solid ${selectedAmenities.includes(a) ? 'var(--terracotta)' : 'var(--border)'}`
                  }}>
                  {a}
                </button>
              ))}
            </div>
          </Section>

          <Section title="Property Images">
            <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
              <input className="form-input" placeholder="Paste image URL..." value={imageInput} onChange={e => setImageInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addImage())} style={{ flex: 1 }} />
              <button type="button" className="btn btn-secondary" onClick={addImage}>Add</button>
            </div>
            {images.length > 0 && (
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {images.map((img, i) => (
                  <div key={i} style={{ position: 'relative' }}>
                    <img src={img} alt="" style={{ width: 80, height: 60, objectFit: 'cover', borderRadius: 8 }}
                      onError={e => { e.target.style.opacity = '0.3'; }} />
                    <button type="button" onClick={() => setImages(imgs => imgs.filter((_, j) => j !== i))}
                      style={{ position: 'absolute', top: -6, right: -6, width: 18, height: 18, borderRadius: '50%', background: '#D32F2F', color: 'white', border: 'none', cursor: 'pointer', fontSize: '0.6rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✕</button>
                  </div>
                ))}
              </div>
            )}
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 8 }}>Paste image URLs (Unsplash, Cloudinary, etc.)</p>
          </Section>

          <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
            <button type="button" className="btn btn-secondary" onClick={() => navigate('/dashboard')}>Cancel</button>
            <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
              {loading ? 'Submitting...' : 'Submit for Review'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
