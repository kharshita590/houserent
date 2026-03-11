import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { FiDroplet, FiMapPin, FiUser, FiPhone, FiMail, FiCalendar, FiCheckCircle, FiXCircle } from 'react-icons/fi';
import { MdBed, MdSquareFoot, MdPets, MdLocalParking } from 'react-icons/md';

const PLACEHOLDER = 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=80';

export default function PropertyDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingForm, setBookingForm] = useState({ startDate: '', message: '', contactInfo: { phone: '' } });
  const [bookingLoading, setBookingLoading] = useState(false);
  const [selectedImg, setSelectedImg] = useState(0);

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await api.get(`/properties/${id}`);
        setProperty(data.property);
      } catch { navigate('/properties'); }
      finally { setLoading(false); }
    };
    fetch();
  }, [id]);

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!user) { navigate('/login'); return; }
    setBookingLoading(true);
    try {
      await api.post(`/bookings/property/${id}`, bookingForm);
      toast.success('Booking request sent!');
      setBookingForm({ startDate: '', message: '', contactInfo: { phone: '' } });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Booking failed');
    } finally { setBookingLoading(false); }
  };

  if (loading) return <div className="loading-center"><div className="spinner" /></div>;
  if (!property) return null;

  const images = property.images?.length ? property.images : [PLACEHOLDER];
  const isOwner = user?._id === property.owner?._id;

  return (
    <div className="page">
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 40, alignItems: 'start' }} className="property-detail-grid">

          {/* Left */}
          <div>
            {/* Image gallery */}
            <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', marginBottom: 8 }}>
              <img src={images[selectedImg] || PLACEHOLDER} alt={property.title}
                style={{ width: '100%', height: 400, objectFit: 'cover' }}
                onError={e => { e.target.src = PLACEHOLDER; }} />
            </div>
            {images.length > 1 && (
              <div style={{ display: 'flex', gap: 8, marginBottom: 32 }}>
                {images.map((img, i) => (
                  <img key={i} src={img} alt="" onClick={() => setSelectedImg(i)}
                    style={{ width: 70, height: 50, objectFit: 'cover', borderRadius: 8, cursor: 'pointer', border: selectedImg === i ? '2px solid var(--terracotta)' : '2px solid transparent' }}
                    onError={e => { e.target.src = PLACEHOLDER; }} />
                ))}
              </div>
            )}

            {/* Info */}
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16, marginBottom: 8, flexWrap: 'wrap' }}>
              <div>
                <span style={{ background: 'var(--terracotta-pale)', color: 'var(--terracotta)', padding: '4px 12px', borderRadius: '50px', fontSize: '0.75rem', fontWeight: 600, textTransform: 'capitalize' }}>
                  {property.type}
                </span>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, color: 'var(--terracotta)' }}>
                  ₹{property.price?.toLocaleString()}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>/{property.priceType || 'month'}</div>
              </div>
            </div>

            <h1 style={{ marginBottom: 12, fontSize: '1.8rem' }}>{property.title}</h1>

            <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-secondary)', marginBottom: 24, fontSize: '0.9rem' }}>
              <FiMapPin size={14} color="var(--terracotta)" />
              {property.location?.address}, {property.location?.city}, {property.location?.state}
            </div>

            {/* Key stats */}
            <div style={{ display: 'flex', gap: 24, padding: '20px 24px', background: 'white', borderRadius: 'var(--radius)', border: '1px solid var(--border)', marginBottom: 28, flexWrap: 'wrap' }}>
              {[
                { icon: MdBed, val: `${property.features?.bedrooms} Bedrooms` },
                { icon: FiDroplet, val: `${property.features?.bathrooms} Bathrooms` },
                ...(property.features?.area ? [{ icon: MdSquareFoot, val: `${property.features.area} sqft` }] : []),
                ...(property.features?.furnished ? [{ icon: FiCheckCircle, val: 'Furnished' }] : []),
                ...(property.features?.parking ? [{ icon: MdLocalParking, val: 'Parking' }] : []),
                ...(property.features?.petFriendly ? [{ icon: MdPets, val: 'Pet Friendly' }] : []),
              ].map(({ icon: Icon, val }) => (
                <div key={val} style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                  <Icon size={16} color="var(--terracotta)" /> {val}
                </div>
              ))}
            </div>

            {/* Description */}
            <h3 style={{ marginBottom: 12 }}>About this property</h3>
            <p style={{ lineHeight: 1.8, marginBottom: 28 }}>{property.description}</p>

            {/* Amenities */}
            {property.amenities?.length > 0 && (
              <>
                <h3 style={{ marginBottom: 12 }}>Amenities</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 28 }}>
                  {property.amenities.map(a => (
                    <span key={a} style={{ padding: '6px 14px', background: 'var(--sage-pale)', color: 'var(--sage)', borderRadius: '50px', fontSize: '0.8rem', fontWeight: 500 }}>{a}</span>
                  ))}
                </div>
              </>
            )}

            {/* Owner */}
            <div style={{ padding: 24, background: 'white', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)' }}>
              <h3 style={{ marginBottom: 16 }}>Listed by</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'var(--terracotta)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '1.2rem', fontWeight: 700 }}>
                  {property.owner?.name?.[0]?.toUpperCase()}
                </div>
                <div>
                  <div style={{ fontWeight: 600 }}>{property.owner?.name}</div>
                  <div style={{ display: 'flex', gap: 16, marginTop: 4, flexWrap: 'wrap' }}>
                    {property.owner?.email && <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.8rem', color: 'var(--text-muted)' }}><FiMail size={12} />{property.owner.email}</div>}
                    {property.owner?.phone && <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.8rem', color: 'var(--text-muted)' }}><FiPhone size={12} />{property.owner.phone}</div>}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Booking card */}
          <div>
            {property.isAvailable && !isOwner ? (
              <div style={{ background: 'white', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', padding: 28, position: 'sticky', top: 90, boxShadow: 'var(--shadow-md)' }}>
                <h3 style={{ marginBottom: 6 }}>Request a Visit</h3>
                <p style={{ fontSize: '0.8rem', marginBottom: 20 }}>Send a booking request to the owner</p>
                <form onSubmit={handleBooking} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <div className="form-group">
                    <label className="form-label"><FiCalendar size={13} style={{ marginRight: 5 }} />Preferred Move-In Date</label>
                    <input className="form-input" type="date" required
                      value={bookingForm.startDate}
                      onChange={e => setBookingForm(f => ({ ...f, startDate: e.target.value }))}
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label"><FiPhone size={13} style={{ marginRight: 5 }} />Your Phone</label>
                    <input className="form-input" type="tel" placeholder="+91 XXXXX XXXXX"
                      value={bookingForm.contactInfo.phone}
                      onChange={e => setBookingForm(f => ({ ...f, contactInfo: { phone: e.target.value } }))}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Message (optional)</label>
                    <textarea className="form-textarea" rows={3} placeholder="Introduce yourself..."
                      value={bookingForm.message}
                      onChange={e => setBookingForm(f => ({ ...f, message: e.target.value }))}
                    />
                  </div>
                  <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center' }} disabled={bookingLoading}>
                    {bookingLoading ? 'Sending...' : 'Send Booking Request'}
                  </button>
                  {!user && <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'center' }}>You'll be asked to log in</p>}
                </form>
              </div>
            ) : (
              <div style={{ background: 'white', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', padding: 28, textAlign: 'center' }}>
                {!property.isAvailable ? (
                  <><FiXCircle size={32} color="#D32F2F" style={{ marginBottom: 12 }} /><h3>Not Available</h3><p style={{ fontSize: '0.875rem', marginTop: 8 }}>This property is currently rented.</p></>
                ) : (
                  <><FiUser size={32} color="var(--terracotta)" style={{ marginBottom: 12 }} /><h3>Your Listing</h3><p style={{ fontSize: '0.875rem', marginTop: 8 }}>This is your property.</p></>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
      <style>{`
        @media(max-width:900px){
          .property-detail-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
