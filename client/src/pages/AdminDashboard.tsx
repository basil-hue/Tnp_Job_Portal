import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import api from '../api/client';
import { logout } from '../store/authSlice';
import type { RootState } from '../store/store';
import { 
  LayoutDashboard, 
  Briefcase, 
  FileText, 
  LogOut, 
  Users, 
  ShieldCheck, 
  Search, 
  Bell, 
  Mail, 
  TrendingUp, 
  CheckCircle2, 
  Clock, 
  Plus, 
  Settings,
  ArrowRight
} from 'lucide-react';
import AdminJobs from '../components/AdminJobs';
import AdminApplications from '../components/AdminApplications';

const AdminDashboard = () => {
  const [stats, setStats] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'jobs' | 'applications'>('overview');
  const [searchTerm, setSearchTerm] = useState('');
  
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get('/api/admin/stats');
        setStats({
          totalUsers: response.data.stats?.totalUsers ?? 0,
          totalJobs: response.data.stats?.totalJobs ?? 0,
          totalApplications: response.data.stats?.totalApplications ?? 0,
          totalShortlistedOrHired: response.data.stats?.totalShortlistedOrHired ?? 0,
          recentApplications: response.data.recentApplications ?? []
        });
      } catch (error) {
        console.error('Error fetching stats', error);
      }
    };
    if (activeTab === 'overview') fetchStats();
  }, [activeTab]);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/admin/login');
  };

  return (
    <div className="coursue-bg">
      {/* COURSUE STYLE LEFT SIDEBAR FOR ADMIN */}
      <aside className="coursue-sidebar">
        <div className="coursue-brand">
          <div className="coursue-brand-icon" style={{ background: 'linear-gradient(135deg, #4F46E5, #7C3AED)' }}>
            <ShieldCheck size={16} fill="#FFFFFF" />
          </div>
          <span>TNP Admin</span>
        </div>

        <div className="coursue-section-header">ADMINISTRATION</div>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          <button 
            onClick={() => setActiveTab('overview')} 
            className={`coursue-nav-item ${activeTab === 'overview' ? 'active' : ''}`}
          >
            <div className="coursue-nav-icon-box"><LayoutDashboard size={16} /></div>
            Portal Overview
          </button>
          <button 
            onClick={() => setActiveTab('jobs')} 
            className={`coursue-nav-item ${activeTab === 'jobs' ? 'active' : ''}`}
          >
            <div className="coursue-nav-icon-box"><Briefcase size={16} /></div>
            Manage Jobs
          </button>
          <button 
            onClick={() => setActiveTab('applications')} 
            className={`coursue-nav-item ${activeTab === 'applications' ? 'active' : ''}`}
          >
            <div className="coursue-nav-icon-box"><FileText size={16} /></div>
            Applications
          </button>
        </nav>

        <div className="coursue-section-header" style={{ marginTop: 'auto' }}>SYSTEM</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          <button onClick={handleLogout} className="coursue-nav-item" style={{ color: '#EF4444' }}>
            <LogOut size={16} /> Logout Admin
          </button>
        </div>
      </aside>

      {/* MAIN WORKSPACE WRAPPER */}
      <main className="coursue-main">
        {/* COURSUE TOP HEADER BAR */}
        <header className="coursue-header" style={{ height: '54px', padding: '0 1.15rem', flexShrink: 0 }}>
          <div className="coursue-search-box">
            <Search size={15} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }} />
            <input 
              type="text"
              className="coursue-search-input"
              style={{ padding: '0.45rem 1rem 0.45rem 2.4rem', fontSize: '0.8125rem' }}
              placeholder="Search candidate records, jobs, or applications..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="coursue-top-actions">

            <div style={{ width: 1, height: 22, backgroundColor: '#E2E8F0', margin: '0 0.25rem' }}></div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
              <div style={{ width: 34, height: 34, borderRadius: '50%', background: '#4F46E5', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '0.85rem' }}>
                {user?.name?.charAt(0) || 'A'}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '0.8125rem', fontWeight: 800, color: '#0F172A', lineHeight: 1.1 }}>
                  {user?.name || 'Administrator'}
                </span>
                <span style={{ fontSize: '0.65rem', color: '#6366F1', fontWeight: 700 }}>TNP SuperAdmin</span>
              </div>
            </div>
          </div>
        </header>

        {/* 2-COLUMN ALIGNED WORKSPACE GRID */}
        <div style={{ padding: '0 1.15rem 1.15rem 1.15rem', display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden' }}>
          {activeTab === 'overview' && (
            <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              {/* HERO ADMIN BANNER */}
              <div 
                className="coursue-hero" 
                style={{ 
                  marginBottom: '0.75rem', 
                  padding: '1.1rem 1.35rem', 
                  borderRadius: '16px', 
                  backgroundImage: `linear-gradient(135deg, rgba(30, 27, 75, 0.88) 0%, rgba(67, 56, 202, 0.85) 50%, rgba(124, 58, 237, 0.88) 100%), url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              >
                <div style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.9)', marginBottom: '0.3rem' }}>
                  ADMINISTRATION DASHBOARD
                </div>
                <h1 className="coursue-hero-title" style={{ fontSize: '1.15rem', marginBottom: '0.5rem', lineHeight: 1.25 }}>
                  TNP Placement Management Console & Live Recruitment Monitoring ⚡
                </h1>
                <div style={{ fontSize: '0.75rem', color: '#E0E7FF', marginBottom: '0.75rem' }}>
                  Control job postings, review student applications, and manage placement drives effortlessly.
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button onClick={() => setActiveTab('jobs')} className="coursue-hero-btn" style={{ padding: '0.4rem 0.95rem', fontSize: '0.75rem', background: '#FFFFFF', color: '#3730A3' }}>
                    Post New Role <Plus size={12} />
                  </button>
                  <button onClick={() => setActiveTab('applications')} className="coursue-hero-btn" style={{ padding: '0.4rem 0.95rem', fontSize: '0.75rem', background: 'rgba(255,255,255,0.15)', color: '#FFFFFF', border: '1px solid rgba(255,255,255,0.3)' }}>
                    Review Applications <ArrowRight size={12} />
                  </button>
                </div>
              </div>

              {/* BENTO STAT CARDS ROW */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.65rem', marginBottom: '0.75rem' }}>
                <div className="coursue-stat-pill" style={{ padding: '0.65rem 0.85rem', borderRadius: '12px' }}>
                  <div style={{ width: 34, height: 34, borderRadius: '50%', background: '#EEF2FF', color: '#6366F1', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Users size={16} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.65rem', color: '#94A3B8', fontWeight: 600 }}>Total Candidates</div>
                    <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#0F172A' }}>{stats?.totalUsers ?? 0} Registered</div>
                  </div>
                </div>

                <div className="coursue-stat-pill" style={{ padding: '0.65rem 0.85rem', borderRadius: '12px' }}>
                  <div style={{ width: 34, height: 34, borderRadius: '50%', background: '#EFF6FF', color: '#2563EB', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Briefcase size={16} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.65rem', color: '#94A3B8', fontWeight: 600 }}>Active Job Roles</div>
                    <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#0F172A' }}>{stats?.totalJobs ?? 0} Openings</div>
                  </div>
                </div>

                <div className="coursue-stat-pill" style={{ padding: '0.65rem 0.85rem', borderRadius: '12px' }}>
                  <div style={{ width: 34, height: 34, borderRadius: '50%', background: '#FEF3C7', color: '#D97706', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <FileText size={16} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.65rem', color: '#94A3B8', fontWeight: 600 }}>Total Applications</div>
                    <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#D97706' }}>{stats?.totalApplications ?? 0} Submitted</div>
                  </div>
                </div>

                <div className="coursue-stat-pill" style={{ padding: '0.65rem 0.85rem', borderRadius: '12px' }}>
                  <div style={{ width: 34, height: 34, borderRadius: '50%', background: '#ECFDF5', color: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <TrendingUp size={16} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.65rem', color: '#94A3B8', fontWeight: 600 }}>Shortlisted / Hired</div>
                    <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#059669' }}>
                      {stats?.totalShortlistedOrHired ?? 0} Candidates
                    </div>
                  </div>
                </div>
              </div>

              {/* RECENT APPLICATIONS TABLE CARD */}
              <div className="coursue-card" style={{ flex: 1, padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                <div style={{ padding: '0.75rem 1rem', borderBottom: '1px solid #E2E8F0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 style={{ fontSize: '0.9rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>Recent Application Activity</h3>
                  <button onClick={() => setActiveTab('applications')} style={{ background: 'none', border: 'none', color: '#6366F1', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer' }}>
                    View All Applications &rarr;
                  </button>
                </div>

                <div style={{ overflowY: 'auto', flex: 1 }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                      <tr style={{ background: '#F8FAFC', borderBottom: '1px solid #E2E8F0', fontSize: '0.68rem', textTransform: 'uppercase', color: '#64748B', letterSpacing: '0.05em' }}>
                        <th style={{ textAlign: 'left', padding: '0.65rem 0.85rem' }}>Candidate</th>
                        <th style={{ textAlign: 'left', padding: '0.65rem 0.85rem' }}>Job Applied For</th>
                        <th style={{ textAlign: 'left', padding: '0.65rem 0.85rem' }}>Applied Date</th>
                        <th style={{ textAlign: 'left', padding: '0.65rem 0.85rem' }}>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {stats?.recentApplications?.length > 0 ? (
                        stats.recentApplications.map((app: any) => (
                          <tr key={app.id} style={{ borderBottom: '1px solid #F1F5F9' }}>
                            <td style={{ padding: '0.65rem 0.85rem' }}>
                              <div style={{ fontWeight: 700, color: '#0F172A', fontSize: '0.78125rem' }}>{app.user.name}</div>
                              <div style={{ fontSize: '0.7rem', color: '#64748B' }}>{app.user.email}</div>
                            </td>
                            <td style={{ padding: '0.65rem 0.85rem', fontWeight: 600, color: '#334155', fontSize: '0.78125rem' }}>{app.job.title}</td>
                            <td style={{ padding: '0.65rem 0.85rem', color: '#64748B', fontSize: '0.72rem' }}>{new Date(app.createdAt).toLocaleDateString()}</td>
                            <td style={{ padding: '0.65rem 0.85rem' }}>
                              <span style={{
                                background: app.status === 'Hired' || app.status === 'Shortlisted' ? '#D1FAE5' : app.status === 'Reviewing' ? '#FEF3C7' : '#DBEAFE',
                                color: app.status === 'Hired' || app.status === 'Shortlisted' ? '#065F46' : app.status === 'Reviewing' ? '#92400E' : '#1E40AF',
                                padding: '0.2rem 0.55rem', borderRadius: '9999px', fontSize: '0.68rem', fontWeight: 700
                              }}>
                                {app.status}
                              </span>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={4} style={{ textAlign: 'center', padding: '2rem', color: '#64748B', fontSize: '0.8125rem' }}>No recent applications found.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'jobs' && <AdminJobs />}
          {activeTab === 'applications' && <AdminApplications />}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
