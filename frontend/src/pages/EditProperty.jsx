import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../utils/api';
import toast from 'react-hot-toast';

const AMENITIES_LIST = ['WiFi', 'AC', 'Gym', 'Swimming Pool', 'Security', 'Power Backup', 'Lift', 'CCTV', 'Gas Pipeline', 'Water 24/7', 'Balcony', 'Terrace'];

export default function EditProperty() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [selectedAmenities, setSelectedAmenities] = useState([]);
  const [images, setImages] = useState([]);
  const [imageInput, setImageInput] = useState('');
  const [form, setForm] = useState({
    title: '', description: '', type: 'apartment', price: '', priceType: 'monthly',
    location: { address: '', city: '', state: '', zipCode: '' },
    features: { bedrooms: 1, bathrooms: 1, area: '', furnished: false, parking: false, petFriendly: false }
  });

  useEffect(() => {
    api.get(`/properties/${id}`).then(({ data }) => {
      const p = data.property;
      setForm({
        title: p.title, description: p.description, type: p.type, price: p.price, priceType: p.priceType,
        location: p.location, features: p.features
      });
      setSelectedAmenities(p.amenities || []);
      setImages(p.images || []);
    }).catch(() => navigate('/dashboard')).finally(() => setFetching(false));
  }, [id]);

  const set = (f, v) => setForm(prev => ({ ...prev, [f]: v }));
  const setLoc = (f, v) => setForm(prev => ({ ...prev, location: { ...prev.location, [f]: v } }));
  const setFeat = (f, v) => setForm(prev => ({ ...prev, features: { ...prev.features, [f]: v } }));
  const toggleAmenity = (a) => setSelectedAmenities(prev => prev.includes(a) ? prev.filter(x => x !== a) : [...prev, a]);
  const addImage = () => { if (imageInput.trim()) { setImages(i => [...i, imageInput.trim()]); setImageInput(''); } };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.put(`/properties/${id}`, { ...form, amenities: selectedAmenities, images });
      toast.success('Property updated!');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally { setLoading(false); }
  };

  if (fetching) return <div className="loading-center"><div className="spinner" /></div>;

  const Section = ({ title, children }) => (
    <div style={{ background: 'white', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', padding: '24px 28px', marginBottom: 20 }}>
      <h3 style={{ marginBottom: 20, paddingBottom: 12, borderBottom: '1px solid var(--border)' }}>{title}</h3>
      {children}
    </div>
  );

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: 800 }}>
        <h1 style={{ marginBottom: 8 }}>Edit Property</h1>
        <p style={{ marginBottom: 32 }}>Update your property listing details</p>

        <form onSubmit={handleSubmit}>
          <Section title="Basic Information">
            <div className="form-group" style={{ marginBottom: 16 }}>
              <label className="form-label">Property Title *</label>
              <input className="form-input" required value={form.title} onChange={e => set('title', e.target.value)} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div className="form-group">
                <label className="form-label">Property Type</label>
                <select className="form-select" value={form.type} onChange={e => set('type', e.target.value)}>
                  {['apartment','house','villa','studio','condo','townhouse'].map(t => <option key={t} value={t}>{t.charAt(0).toUpperCase()+t.slice(1)}</option>)}
                </select>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <div className="form-group" style={{ flex: 2 }}>
                  <label className="form-label">Rent (₹)</label>
                  <input className="form-input" type="number" required value={form.price} onChange={e => set('price', e.target.value)} />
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
            </div>
            <div className="form-group" style={{ marginTop: 16 }}>
              <label className="form-label">Description</label>
              <textarea className="form-textarea" rows={4} value={form.description} onChange={e => set('description', e.target.value)} />
            </div>
          </Section>

          <Section title="Location">
            <div className="form-group" style={{ marginBottom: 16 }}>
              <label className="form-label">Street Address</label>
              <input className="form-input" value={form.location.address} onChange={e => setLoc('address', e.target.value)} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
              <div className="form-group">
                <label className="form-label">City</label>
                <input className="form-input" value={form.location.city} onChange={e => setLoc('city', e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">State</label>
                <input className="form-input" value={form.location.state} onChange={e => setLoc('state', e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">ZIP</label>
                <input className="form-input" value={form.location.zipCode} onChange={e => setLoc('zipCode', e.target.value)} />
              </div>
            </div>
          </Section>

          <Section title="Features">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
              <div className="form-group">
                <label className="form-label">Bedrooms</label>
                <input className="form-input" type="number" min="0" value={form.features.bedrooms} onChange={e => setFeat('bedrooms', Number(e.target.value))} />
              </div>
              <div className="form-group">
                <label className="form-label">Bathrooms</label>
                <input className="form-input" type="number" min="0" value={form.features.bathrooms} onChange={e => setFeat('bathrooms', Number(e.target.value))} />
              </div>
              <div className="form-group">
                <label className="form-label">Area (sqft)</label>
                <input className="form-input" type="number" min="0" value={form.features.area} onChange={e => setFeat('area', e.target.value)} />
              </div>
            </div>
            <div style={{ display: 'flex', gap: 24, marginTop: 16 }}>
              {[['furnished','Furnished'],['parking','Parking'],['petFriendly','Pet Friendly']].map(([f,l]) => (
                <label key={f} style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: '0.875rem' }}>
                  <input type="checkbox" checked={form.features[f]} onChange={e => setFeat(f, e.target.checked)} style={{ accentColor: 'var(--terracotta)' }} /> {l}
                </label>
              ))}
            </div>
          </Section>

          <Section title="Amenities">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {AMENITIES_LIST.map(a => (
                <button key={a} type="button" onClick={() => toggleAmenity(a)}
                  style={{ padding: '6px 14px', borderRadius: '50px', fontSize: '0.8rem', cursor: 'pointer',
                    background: selectedAmenities.includes(a) ? 'var(--terracotta)' : 'var(--cream)',
                    color: selectedAmenities.includes(a) ? 'white' : 'var(--text-secondary)',
                    border: `1.5px solid ${selectedAmenities.includes(a) ? 'var(--terracotta)' : 'var(--border)'}` }}>
                  {a}
                </button>
              ))}
            </div>
          </Section>

          <Section title="Images">
            <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
              <input className="form-input" placeholder="Paste image URL..." value={imageInput} onChange={e => setImageInput(e.target.value)} style={{ flex: 1 }} />
              <button type="button" className="btn btn-secondary" onClick={addImage}>Add</button>
            </div>
            {images.length > 0 && (
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {images.map((img, i) => (
                  <div key={i} style={{ position: 'relative' }}>
                    <img src={img} alt="" style={{ width: 80, height: 60, objectFit: 'cover', borderRadius: 8 }} onError={e => { e.target.style.opacity = '0.3'; }} />
                    <button type="button" onClick={() => setImages(imgs => imgs.filter((_, j) => j !== i))}
                      style={{ position: 'absolute', top: -6, right: -6, width: 18, height: 18, borderRadius: '50%', background: '#D32F2F', color: 'white', border: 'none', cursor: 'pointer', fontSize: '0.6rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✕</button>
                  </div>
                ))}
              </div>
            )}
          </Section>

          <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
            <button type="button" className="btn btn-secondary" onClick={() => navigate('/dashboard')}>Cancel</button>
            <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>{loading ? 'Saving...' : 'Save Changes'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
