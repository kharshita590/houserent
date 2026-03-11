import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { FiUser, FiMail, FiLock, FiPhone, FiHome } from 'react-icons/fi';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password.length < 6) { setError('Password must be at least 6 characters'); return; }
    setLoading(true);
    try {
      await register(form);
      toast.success('Account created!');
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally { setLoading(false); }
  };

  const Field = ({ icon: Icon, label, type, placeholder, field, required = true }) => (
    <div className="form-group">
      <label className="form-label">{label}</label>
      <div style={{ position: 'relative' }}>
        <Icon style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} size={16} />
        <input className="form-input" type={type} required={required} placeholder={placeholder}
          value={form[field]} onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
          style={{ paddingLeft: 40 }} />
      </div>
    </div>
  );

  return (
    <div style={{ minHeight: '100vh', background: 'var(--cream)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 16px' }}>
      <div style={{ width: '100%', maxWidth: 420 }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 44, height: 44, background: 'var(--terracotta)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <FiHome color="white" size={22} />
            </div>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700 }}>
              House<span style={{ color: 'var(--terracotta)' }}>Hunt</span>
            </span>
          </Link>
        </div>

        <div style={{ background: 'white', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', padding: '36px 32px', boxShadow: 'var(--shadow-md)' }}>
          <h2 style={{ marginBottom: 6, textAlign: 'center' }}>Create Account</h2>
          <p style={{ textAlign: 'center', fontSize: '0.875rem', marginBottom: 28 }}>Join thousands of renters and landlords</p>

          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <Field icon={FiUser} label="Full Name" type="text" placeholder="John Doe" field="name" />
            <Field icon={FiMail} label="Email Address" type="email" placeholder="you@example.com" field="email" />
            <Field icon={FiPhone} label="Phone Number" type="tel" placeholder="+91 XXXXX XXXXX" field="phone" required={false} />
            <Field icon={FiLock} label="Password" type="password" placeholder="Min 6 characters" field="password" />
            <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center', marginTop: 4 }} disabled={loading}>
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: 24, fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            Already have an account? <Link to="/login" style={{ color: 'var(--terracotta)', fontWeight: 500 }}>Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
