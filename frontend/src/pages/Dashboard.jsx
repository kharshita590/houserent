import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { FiPlus, FiEdit2, FiTrash2, FiHome, FiCalendar, FiClock, FiCheck, FiX } from 'react-icons/fi';

const PLACEHOLDER = 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400&q=80';

export default function Dashboard() {
  const { user } = useAuth();
  const [tab, setTab] = useState('listings');
  const [properties, setProperties] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [ownerBookings, setOwnerBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      try {
        const [propsRes, bookingsRes, ownerBookingsRes] = await Promise.all([
          api.get('/properties/my'),
          api.get('/bookings/my'),
          api.get('/bookings/owner')
        ]);
        setProperties(propsRes.data.properties);
        setBookings(bookingsRes.data.bookings);
        setOwnerBookings(ownerBookingsRes.data.bookings);
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    fetchAll();
  }, []);

  const deleteProperty = async (id) => {
    if (!confirm('Delete this property?')) return;
    try {
      await api.delete(`/properties/${id}`);
      setProperties(p => p.filter(x => x._id !== id));
      toast.success('Property deleted');
    } catch { toast.error('Delete failed'); }
  };

  const updateBookingStatus = async (id, status) => {
    try {
      await api.put(`/bookings/${id}/status`, { status });
      setOwnerBookings(b => b.map(x => x._id === id ? { ...x, status } : x));
      toast.success(`Booking ${status}`);
    } catch { toast.error('Update failed'); }
  };

  const tabs = [
    { key: 'listings', label: 'My Listings', count: properties.length },
    { key: 'bookings', label: 'My Requests', count: bookings.length },
    { key: 'incoming', label: 'Incoming Requests', count: ownerBookings.length },
  ];

  const StatusBadge = ({ status }) => <span className={`badge badge-${status}`}>{status}</span>;

  if (loading) return <div className="loading-center"><div className="spinner" /></div>;

  return (
    <div className="page">
      <div className="container">
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32, flexWrap: 'wrap', gap: 16 }}>
          <div>
            <h1 style={{ marginBottom: 4 }}>My Dashboard</h1>
            <p>Welcome back, {user.name} 👋</p>
          </div>
          <Link to="/add-property" className="btn btn-primary">
            <FiPlus /> List a Property
          </Link>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 16, marginBottom: 32 }}>
          {[
            { label: 'My Listings', value: properties.length, icon: FiHome, color: 'var(--terracotta)' },
            { label: 'My Requests', value: bookings.length, icon: FiCalendar, color: 'var(--sage)' },
            { label: 'Pending Approval', value: properties.filter(p => p.status === 'pending').length, icon: FiClock, color: 'var(--gold)' },
            { label: 'Approved', value: properties.filter(p => p.status === 'approved').length, icon: FiCheck, color: '#4CAF50' },
          ].map(({ label, value, icon: Icon, color }) => (
            <div key={label} style={{ background: 'white', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', padding: '20px 24px', display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: `${color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon size={20} color={color} />
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700 }}>{value}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 4, marginBottom: 24, background: 'white', padding: 6, borderRadius: '50px', border: '1px solid var(--border)', width: 'fit-content', flexWrap: 'wrap' }}>
          {tabs.map(t => (
            <button key={t.key} onClick={() => setTab(t.key)} className="btn btn-sm"
              style={{ borderRadius: '50px', background: tab === t.key ? 'var(--charcoal)' : 'transparent', color: tab === t.key ? 'white' : 'var(--text-secondary)', border: 'none' }}>
              {t.label} {t.count > 0 && <span style={{ background: tab === t.key ? 'rgba(255,255,255,0.2)' : 'var(--border)', borderRadius: '50px', padding: '1px 7px', fontSize: '0.7rem' }}>{t.count}</span>}
            </button>
          ))}
        </div>

        {/* Content */}
        {tab === 'listings' && (
          properties.length === 0 ? (
            <div className="empty-state">
              <div style={{ fontSize: '3rem', marginBottom: 12 }}>🏠</div>
              <h3>No listings yet</h3>
              <p>Start by adding your first property</p>
              <Link to="/add-property" className="btn btn-primary" style={{ marginTop: 16 }}>Add Property</Link>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {properties.map(p => (
                <div key={p._id} style={{ background: 'white', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', padding: 20, display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
                  <img src={p.images?.[0] || PLACEHOLDER} alt={p.title} style={{ width: 80, height: 60, objectFit: 'cover', borderRadius: 10, flexShrink: 0 }} onError={e => { e.target.src = PLACEHOLDER; }} />
                  <div style={{ flex: 1, minWidth: 200 }}>
                    <div style={{ fontWeight: 600, marginBottom: 4 }}>{p.title}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{p.location?.city}, {p.location?.state}</div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--terracotta)', fontWeight: 600, marginTop: 4 }}>₹{p.price?.toLocaleString()}/mo</div>
                  </div>
                  <StatusBadge status={p.status} />
                  <div style={{ display: 'flex', gap: 8 }}>
                    <Link to={`/edit-property/${p._id}`} className="btn btn-secondary btn-sm"><FiEdit2 size={13} /> Edit</Link>
                    <button className="btn btn-sm" style={{ background: '#FDECEA', color: '#D32F2F', border: 'none' }} onClick={() => deleteProperty(p._id)}><FiTrash2 size={13} /></button>
                  </div>
                </div>
              ))}
            </div>
          )
        )}

        {tab === 'bookings' && (
          bookings.length === 0 ? (
            <div className="empty-state">
              <div style={{ fontSize: '3rem', marginBottom: 12 }}>📋</div>
              <h3>No booking requests</h3>
              <p>Browse properties and send booking requests</p>
              <Link to="/properties" className="btn btn-primary" style={{ marginTop: 16 }}>Browse Properties</Link>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {bookings.map(b => (
                <div key={b._id} style={{ background: 'white', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', padding: 20, display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
                  <img src={b.property?.images?.[0] || PLACEHOLDER} alt="" style={{ width: 80, height: 60, objectFit: 'cover', borderRadius: 10 }} onError={e => { e.target.src = PLACEHOLDER; }} />
                  <div style={{ flex: 1, minWidth: 200 }}>
                    <div style={{ fontWeight: 600, marginBottom: 4 }}>{b.property?.title}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{b.property?.location?.city}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 4 }}>Move-in: {new Date(b.startDate).toLocaleDateString()}</div>
                  </div>
                  <StatusBadge status={b.status} />
                  {b.status === 'pending' && (
                    <button className="btn btn-sm" style={{ background: '#FDECEA', color: '#D32F2F', border: 'none' }}
                      onClick={() => updateBookingStatus(b._id, 'cancelled')}>Cancel</button>
                  )}
                </div>
              ))}
            </div>
          )
        )}

        {tab === 'incoming' && (
          ownerBookings.length === 0 ? (
            <div className="empty-state">
              <div style={{ fontSize: '3rem', marginBottom: 12 }}>📬</div>
              <h3>No incoming requests</h3>
              <p>Booking requests from tenants will appear here</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {ownerBookings.map(b => (
                <div key={b._id} style={{ background: 'white', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', padding: 20, display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
                  <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--terracotta)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, flexShrink: 0 }}>
                    {b.tenant?.name?.[0]?.toUpperCase()}
                  </div>
                  <div style={{ flex: 1, minWidth: 200 }}>
                    <div style={{ fontWeight: 600 }}>{b.tenant?.name}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>for: {b.property?.title}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 2 }}>{b.tenant?.email}</div>
                    {b.message && <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: 6, fontStyle: 'italic' }}>"{b.message}"</div>}
                  </div>
                  <StatusBadge status={b.status} />
                  {b.status === 'pending' && (
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button className="btn btn-sm" style={{ background: 'var(--sage-pale)', color: 'var(--sage)', border: 'none' }}
                        onClick={() => updateBookingStatus(b._id, 'approved')}><FiCheck size={13} /> Approve</button>
                      <button className="btn btn-sm" style={{ background: '#FDECEA', color: '#D32F2F', border: 'none' }}
                        onClick={() => updateBookingStatus(b._id, 'rejected')}><FiX size={13} /> Reject</button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )
        )}
      </div>
    </div>
  );
}
