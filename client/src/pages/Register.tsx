import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/client';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setError('');
    setLoading(true);

    try {
      await api.post('/api/auth/candidate/register', { name, email, password });
      navigate('/login');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Registration failed');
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

        {/* Form Container */}
        <main className="horizon-auth-body" style={{ maxWidth: '370px' }}>
          <div className="horizon-login-card" style={{ padding: '1.5rem 1.75rem', borderRadius: '16px' }}>
            <h2 style={{ fontSize: '1.35rem', marginBottom: '0.15rem' }}>Create Account</h2>
            <p className="subtitle" style={{ fontSize: '0.8rem', marginBottom: '1.15rem' }}>Please enter your details to sign up</p>

            <form onSubmit={handleRegister}>
              <div className="horizon-field-group" style={{ marginBottom: '0.65rem' }}>
                <label style={{ fontSize: '0.75rem' }}>Full Name</label>
                <input 
                  type="text" 
                  className="horizon-input" 
                  placeholder="Jonathan Reichert" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={{ padding: '0.6rem 0.85rem', fontSize: '0.85rem' }}
                  required 
                />
              </div>

              <div className="horizon-field-group" style={{ marginBottom: '0.65rem' }}>
                <label style={{ fontSize: '0.75rem' }}>Email Address</label>
                <input 
                  type="email" 
                  className="horizon-input" 
                  placeholder="Jonathan_Reichert07" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{ padding: '0.6rem 0.85rem', fontSize: '0.85rem' }}
                  required 
                />
              </div>

              <div className="horizon-field-group" style={{ marginBottom: '0.65rem' }}>
                <label style={{ fontSize: '0.75rem' }}>Password</label>
                <input 
                  type="password" 
                  className="horizon-input" 
                  placeholder="••••••••••••" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{ padding: '0.6rem 0.85rem', fontSize: '0.85rem' }}
                  required 
                />
              </div>

              <div className="horizon-field-group" style={{ marginBottom: '0.65rem' }}>
                <label style={{ fontSize: '0.75rem' }}>Confirm Password</label>
                <input 
                  type="password" 
                  className="horizon-input" 
                  placeholder="••••••••••••" 
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  style={{ padding: '0.6rem 0.85rem', fontSize: '0.85rem' }}
                  required 
                />
              </div>

              {error && (
                <div style={{ color: '#DC2626', fontSize: '0.75rem', marginTop: '0.25rem', textAlign: 'center' }}>
                  {error}
                </div>
              )}

              <button type="submit" className="horizon-btn-submit" style={{ padding: '0.75rem', marginTop: '0.85rem', fontSize: '0.875rem' }} disabled={loading}>
                {loading ? 'Creating Account...' : 'Create Account'}
              </button>
            </form>
          </div>

          <div className="horizon-auth-footer" style={{ marginTop: '0.85rem', fontSize: '0.8125rem' }}>
            Already have an account? <Link to="/login">Sign in</Link>
          </div>
        </main>

      </div>
    </div>
  );
};

export default Register;
