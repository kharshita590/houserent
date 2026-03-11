import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiMenu, FiX, FiHome, FiUser, FiLogOut, FiPlusCircle, FiSettings } from 'react-icons/fi';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setDropdownOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav style={{
      background: 'white',
      borderBottom: '1px solid #E8E0D8',
      position: 'sticky', top: 0, zIndex: 100,
      backdropFilter: 'blur(10px)'
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '70px' }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: 36, height: 36, background: 'var(--terracotta)',
            borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <FiHome color="white" size={18} />
          </div>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.3rem', color: 'var(--charcoal)' }}>
            House<span style={{ color: 'var(--terracotta)' }}>Hunt</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }} className="desktop-nav">
          <Link to="/properties" className={`btn btn-ghost btn-sm ${isActive('/properties') ? 'active-nav' : ''}`}
            style={isActive('/properties') ? { color: 'var(--terracotta)', background: 'var(--terracotta-pale)' } : {}}>
            Browse Properties
          </Link>
          {user && (
            <Link to="/add-property" className="btn btn-ghost btn-sm">
              <FiPlusCircle size={15} /> List Property
            </Link>
          )}
          {user?.role === 'admin' && (
            <Link to="/admin" className="btn btn-ghost btn-sm">
              <FiSettings size={15} /> Admin
            </Link>
          )}
        </div>

        {/* Auth */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {!user ? (
            <>
              <Link to="/login" className="btn btn-secondary btn-sm">Log In</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Sign Up</Link>
            </>
          ) : (
            <div style={{ position: 'relative' }}>
              <button onClick={() => setDropdownOpen(!dropdownOpen)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  padding: '8px 12px', borderRadius: '50px', border: '1.5px solid var(--border)',
                  background: 'white', cursor: 'pointer', fontFamily: 'var(--font-body)'
                }}>
                <div style={{
                  width: 28, height: 28, borderRadius: '50%', background: 'var(--terracotta)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '0.8rem', fontWeight: 600
                }}>
                  {user.name[0].toUpperCase()}
                </div>
                <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>{user.name.split(' ')[0]}</span>
              </button>
              {dropdownOpen && (
                <div style={{
                  position: 'absolute', right: 0, top: '110%',
                  background: 'white', borderRadius: '12px', border: '1px solid var(--border)',
                  boxShadow: 'var(--shadow-lg)', minWidth: '180px', overflow: 'hidden', zIndex: 200
                }}>
                  <Link to="/dashboard" onClick={() => setDropdownOpen(false)} style={{
                    display: 'flex', alignItems: 'center', gap: '10px',
                    padding: '12px 16px', color: 'var(--text-primary)', fontSize: '0.875rem',
                    transition: 'background var(--transition)'
                  }}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--cream)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    <FiUser size={15} /> My Dashboard
                  </Link>
                  <div style={{ height: 1, background: 'var(--border)' }} />
                  <button onClick={handleLogout} style={{
                    display: 'flex', alignItems: 'center', gap: '10px', width: '100%',
                    padding: '12px 16px', color: '#D32F2F', fontSize: '0.875rem',
                    background: 'transparent', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-body)'
                  }}
                    onMouseEnter={e => e.currentTarget.style.background = '#FDECEA'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    <FiLogOut size={15} /> Sign Out
                  </button>
                </div>
              )}
            </div>
          )}
          <button className="btn btn-ghost btn-sm" style={{ display: 'none' }}
            onClick={() => setMobileOpen(!mobileOpen)} id="mobile-toggle">
            {mobileOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>
      </div>

      <style>{`
        @media(max-width:768px){
          .desktop-nav { display: none !important; }
          #mobile-toggle { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}
