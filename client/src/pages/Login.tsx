import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/client';
import { loginSuccess } from '../store/authSlice';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await api.post('/api/auth/candidate/login', { email, password });
      dispatch(loginSuccess(response.data));
      navigate('/user');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Candidate login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="horizon-auth-wrapper">
      <div className="horizon-auth-frame">
        
        {/* Background Building Photo */}
        <div className="horizon-building-bg"></div>

        {/* Brand Header */}
        <header className="horizon-brand-header">
          <div className="horizon-brand-icon" style={{ width: '40px', height: '40px', background: '#1F2937', borderRadius: '10px', color: '#FFFFFF' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 17L12 22L22 17" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 12L12 17L22 12" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div>
            <div className="horizon-brand-title" style={{ fontSize: '1.25rem' }}>TNP PORTAL</div>
            <div className="horizon-brand-subtitle">CAREERS & RECRUITMENT</div>
          </div>
        </header>

        {/* Main Body with Floating Login Card */}
        <main className="horizon-auth-body">
          <div className="horizon-login-card">
            <h2>Candidate Login</h2>
            <p className="subtitle">Please enter your details</p>

            <form onSubmit={handleLogin}>
              <div className="horizon-field-group">
                <label>Email / Username</label>
                <input 
                  type="email" 
                  className="horizon-input" 
                  placeholder="Jonathan_Reichert07" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required 
                />
              </div>

              <div className="horizon-field-group">
                <label>Password</label>
                <input 
                  type="password" 
                  className="horizon-input" 
                  placeholder="••••••••••••" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required 
                />
                <a href="#forgot" onClick={(e) => { e.preventDefault(); alert('Please contact administrator to reset password.'); }} className="horizon-forgot-link">
                  Forgot password?
                </a>
              </div>

              {error && (
                <div style={{ color: '#DC2626', fontSize: '0.8125rem', marginTop: '0.5rem', textAlign: 'center' }}>
                  {error}
                </div>
              )}

              <button type="submit" className="horizon-btn-submit" disabled={loading}>
                {loading ? 'Signing in...' : 'Sign in'}
              </button>
            </form>
          </div>

          {/* Footer Under White Card */}
          <div className="horizon-auth-footer">
            Are you new? <Link to="/register">Create an Account</Link>
            <div style={{ marginTop: '0.5rem', fontSize: '0.75rem', opacity: 0.8 }}>
              Admin access? <Link to="/admin/login">Admin Login</Link>
            </div>
          </div>
        </main>

      </div>
    </div>
  );
};

export default Login;
