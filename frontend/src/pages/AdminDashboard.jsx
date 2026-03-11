import { useState, useEffect } from 'react';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { FiUsers, FiHome, FiClock, FiCalendar, FiCheck, FiX, FiToggleLeft, FiToggleRight } from 'react-icons/fi';

const PLACEHOLDER = 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400&q=80';

export default function AdminDashboard() {
  const [tab, setTab] = useState('overview');
  const [stats, setStats] = useState({});
  const [properties, setProperties] = useState([]);
  const [users, setUsers] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('pending');

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [statsRes, propsRes, usersRes, bookingsRes] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/admin/properties'),
        api.get('/admin/users'),
        api.get('/admin/bookings'),
      ]);
      setStats(statsRes.data.stats);
      setProperties(propsRes.data.properties);
      setUsers(usersRes.data.users);
      setBookings(bookingsRes.data.bookings);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const approveProperty = async (id, status) => {
    try {
      await api.put(`/admin/properties/${id}/status`, { status });
      setProperties(p => p.map(x => x._id === id ? { ...x, status } : x));
      toast.success(`Property ${status}`);
    } catch { toast.error('Update failed'); }
  };

  const toggleUser = async (id) => {
    try {
      const { data } = await api.put(`/admin/users/${id}/toggle`);
      setUsers(u => u.map(x => x._id === id ? { ...x, isActive: data.user.isActive } : x));
      toast.success('User status updated');
    } catch { toast.error('Update failed'); }
  };

  const tabs = [
    { key: 'overview', label: 'Overview', icon: FiHome },
    { key: 'properties', label: 'Properties', icon: FiHome },
    { key: 'users', label: 'Users', icon: FiUsers },
    { key: 'bookings', label: 'Bookings', icon: FiCalendar },
  ];

  const Badge = ({ status }) => <span className={`badge badge-${status}`}>{status}</span>;

  if (loading) return <div className="loading-center"><div className="spinner" /></div>;

  const filteredProperties = filter === 'all' ? properties : properties.filter(p => p.status === filter);

  return (
    <div className="page">
      <div className="container">
        <div style={{ marginBottom: 32 }}>
          <h1 style={{ marginBottom: 4 }}>Admin Dashboard</h1>
          <p>Manage properties, users, and bookings</p>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 4, marginBottom: 28, background: 'white', padding: 6, borderRadius: '50px', border: '1px solid var(--border)', width: 'fit-content', flexWrap: 'wrap' }}>
          {tabs.map(({ key, label, icon: Icon }) => (
            <button key={key} onClick={() => setTab(key)} className="btn btn-sm"
              style={{ borderRadius: '50px', background: tab === key ? 'var(--charcoal)' : 'transparent', color: tab === key ? 'white' : 'var(--text-secondary)', border: 'none' }}>
              <Icon size={13} /> {label}
            </button>
          ))}
        </div>

        {/* Overview */}
        {tab === 'overview' && (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16, marginBottom: 32 }}>
              {[
                { label: 'Total Users', value: stats.totalUsers, icon: FiUsers, color: 'var(--sage)' },
                { label: 'Total Properties', value: stats.totalProperties, icon: FiHome, color: 'var(--terracotta)' },
                { label: 'Pending Review', value: stats.pendingProperties, icon: FiClock, color: 'var(--gold)' },
                { label: 'Total Bookings', value: stats.totalBookings, icon: FiCalendar, color: '#6B3FA0' },
              ].map(({ label, value, icon: Icon, color }) => (
                <div key={label} style={{ background: 'white', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', padding: '20px 24px', display: 'flex', alignItems: 'center', gap: 16 }}>
                  <div style={{ width: 48, height: 48, borderRadius: 14, background: `${color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon size={22} color={color} />
                  </div>
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, lineHeight: 1.1 }}>{value}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{label}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pending properties quick view */}
            <div style={{ background: 'white', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', padding: 24 }}>
              <h3 style={{ marginBottom: 16 }}>Pending Properties ({properties.filter(p => p.status === 'pending').length})</h3>
              {properties.filter(p => p.status === 'pending').length === 0 ? (
                <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '20px 0' }}>All caught up! No pending reviews.</p>
              ) : (
                properties.filter(p => p.status === 'pending').slice(0, 5).map(p => (
                  <div key={p._id} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '12px 0', borderBottom: '1px solid var(--border)', flexWrap: 'wrap' }}>
                    <img src={p.images?.[0] || PLACEHOLDER} alt="" style={{ width: 64, height: 48, objectFit: 'cover', borderRadius: 8, flexShrink: 0 }} onError={e => { e.target.src = PLACEHOLDER; }} />
                    <div style={{ flex: 1, minWidth: 150 }}>
                      <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{p.title}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{p.location?.city} · {p.owner?.name}</div>
                    </div>
                    <div style={{ fontWeight: 600, color: 'var(--terracotta)', fontSize: '0.9rem' }}>₹{p.price?.toLocaleString()}</div>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button className="btn btn-sm" style={{ background: 'var(--sage-pale)', color: 'var(--sage)', border: 'none' }} onClick={() => approveProperty(p._id, 'approved')}>
                        <FiCheck size={13} /> Approve
                      </button>
                      <button className="btn btn-sm" style={{ background: '#FDECEA', color: '#D32F2F', border: 'none' }} onClick={() => approveProperty(p._id, 'rejected')}>
                        <FiX size={13} /> Reject
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Properties */}
        {tab === 'properties' && (
          <div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
              {['all', 'pending', 'approved', 'rejected', 'rented'].map(s => (
                <button key={s} onClick={() => setFilter(s)} className="btn btn-sm"
                  style={{ background: filter === s ? 'var(--charcoal)' : 'white', color: filter === s ? 'white' : 'var(--text-secondary)', border: '1.5px solid var(--border)', textTransform: 'capitalize' }}>
                  {s} ({s === 'all' ? properties.length : properties.filter(p => p.status === s).length})
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {filteredProperties.length === 0 ? (
                <div className="empty-state"><p>No properties found</p></div>
              ) : filteredProperties.map(p => (
                <div key={p._id} style={{ background: 'white', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', padding: 20, display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
                  <img src={p.images?.[0] || PLACEHOLDER} alt="" style={{ width: 80, height: 60, objectFit: 'cover', borderRadius: 10, flexShrink: 0 }} onError={e => { e.target.src = PLACEHOLDER; }} />
                  <div style={{ flex: 1, minWidth: 200 }}>
                    <div style={{ fontWeight: 600, marginBottom: 2 }}>{p.title}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{p.location?.city} · Listed by: {p.owner?.name}</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--terracotta)', fontWeight: 600, marginTop: 4 }}>₹{p.price?.toLocaleString()}/mo</div>
                  </div>
                  <Badge status={p.status} />
                  {p.status === 'pending' && (
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button className="btn btn-sm" style={{ background: 'var(--sage-pale)', color: 'var(--sage)', border: 'none' }} onClick={() => approveProperty(p._id, 'approved')}><FiCheck size={13} /> Approve</button>
                      <button className="btn btn-sm" style={{ background: '#FDECEA', color: '#D32F2F', border: 'none' }} onClick={() => approveProperty(p._id, 'rejected')}><FiX size={13} /> Reject</button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Users */}
        {tab === 'users' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {users.map(u => (
              <div key={u._id} style={{ background: 'white', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
                <div style={{ width: 44, height: 44, borderRadius: '50%', background: u.role === 'admin' ? 'var(--gold)' : 'var(--terracotta)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, flexShrink: 0 }}>
                  {u.name[0].toUpperCase()}
                </div>
                <div style={{ flex: 1, minWidth: 180 }}>
                  <div style={{ fontWeight: 600 }}>{u.name}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{u.email}</div>
                </div>
                <span style={{ padding: '3px 10px', borderRadius: '50px', fontSize: '0.75rem', fontWeight: 600,
                  background: u.role === 'admin' ? 'var(--gold-pale)' : 'var(--sage-pale)',
                  color: u.role === 'admin' ? 'var(--gold)' : 'var(--sage)' }}>
                  {u.role}
                </span>
                <span className={`badge badge-${u.isActive ? 'approved' : 'rejected'}`}>{u.isActive ? 'Active' : 'Suspended'}</span>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{new Date(u.createdAt).toLocaleDateString()}</div>
                {u.role !== 'admin' && (
                  <button className="btn btn-sm" style={{ background: u.isActive ? '#FDECEA' : 'var(--sage-pale)', color: u.isActive ? '#D32F2F' : 'var(--sage)', border: 'none' }}
                    onClick={() => toggleUser(u._id)}>
                    {u.isActive ? <><FiToggleLeft size={13} /> Suspend</> : <><FiToggleRight size={13} /> Activate</>}
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Bookings */}
        {tab === 'bookings' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {bookings.length === 0 ? (
              <div className="empty-state"><p>No bookings yet</p></div>
            ) : bookings.map(b => (
              <div key={b._id} style={{ background: 'white', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
                <div style={{ flex: 1, minWidth: 200 }}>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{b.property?.title}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 2 }}>
                    Tenant: {b.tenant?.name} · Owner: {b.owner?.name}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 2 }}>
                    Move-in: {b.startDate ? new Date(b.startDate).toLocaleDateString() : 'N/A'}
                  </div>
                </div>
                <Badge status={b.status} />
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{new Date(b.createdAt).toLocaleDateString()}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
