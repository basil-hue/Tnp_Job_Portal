import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/client';
import { loginSuccess } from '../store/authSlice';
import { ShieldCheck, Lock, Mail, ArrowRight } from 'lucide-react';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await api.post('/api/auth/admin/login', { email, password });
      dispatch(loginSuccess(response.data));
      navigate('/admin');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Admin authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="horizon-auth-wrapper">
      <div className="horizon-auth-frame">
        
        {/* Background Architectural Photo */}
        <div className="horizon-building-bg"></div>

        {/* Brand Header */}
        <header className="horizon-brand-header">
          <div className="horizon-brand-icon" style={{ width: '40px', height: '40px', background: '#0F172A', borderRadius: '10px', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ShieldCheck size={24} />
          </div>
          <div>
            <div className="horizon-brand-title" style={{ fontSize: '1.25rem', color: '#0F172A' }}>TNP PORTAL</div>
            <div className="horizon-brand-subtitle" style={{ color: '#475569', fontWeight: 600 }}>ADMINISTRATOR SUITE</div>
          </div>
        </header>

        {/* Main Body with Floating Admin Card */}
        <main className="horizon-auth-body">
          <div className="horizon-login-card" style={{ padding: '2.5rem 2.25rem', borderRadius: '20px' }}>
            <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
              <div style={{
                width: '44px', height: '44px', borderRadius: '12px', background: '#EEF2FF',
                border: '1px solid #C7D2FE', display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 0.75rem auto', color: '#4F46E5'
              }}>
                <Lock size={20} />
              </div>
              <h2 style={{ fontSize: '1.45rem', fontWeight: 700, margin: '0 0 0.25rem 0', color: '#0F172A' }}>Admin Login</h2>
              <p className="subtitle" style={{ margin: 0, fontSize: '0.8125rem', color: '#64748B' }}>
                Enter master credentials to access system controls
              </p>
            </div>

            <form onSubmit={handleAdminLogin}>
              <div className="horizon-field-group">
                <label style={{ fontSize: '0.78125rem', fontWeight: 600, color: '#334155' }}>Admin Email</label>
                <div style={{ position: 'relative' }}>
                  <input 
                    type="email" 
                    className="horizon-input" 
                    placeholder="admin@tnp.com" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{ paddingLeft: '2.5rem' }}
                    required 
                  />
                  <Mail size={16} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }} />
                </div>
              </div>

              <div className="horizon-field-group">
                <label style={{ fontSize: '0.78125rem', fontWeight: 600, color: '#334155' }}>Master Password</label>
                <div style={{ position: 'relative' }}>
                  <input 
                    type="password" 
                    className="horizon-input" 
                    placeholder="••••••••••••" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{ paddingLeft: '2.5rem' }}
                    required 
                  />
                  <Lock size={16} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }} />
                </div>
              </div>

              {error && (
                <div style={{ color: '#DC2626', fontSize: '0.8125rem', marginTop: '0.5rem', textAlign: 'center', fontWeight: 500 }}>
                  {error}
                </div>
              )}

              <button type="submit" className="horizon-btn-submit" style={{ backgroundColor: '#0F172A', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }} disabled={loading}>
                {loading ? 'Authenticating...' : <>Authenticate <ArrowRight size={16} /></>}
              </button>
            </form>
          </div>

          {/* Footer Under Card */}
          <div className="horizon-auth-footer" style={{ marginTop: '1.25rem' }}>
            Looking for candidate access? <Link to="/login" style={{ color: '#0F172A', fontWeight: 700 }}>Candidate Portal &rarr;</Link>
          </div>
        </main>

      </div>
    </div>
  );
};

export default AdminLogin;
