import React, { useEffect, useState } from 'react';
import api from '../api/client';
import { Search, FileText, CheckCircle2, User, Building, Calendar, ExternalLink, Eye, X, BookOpen, Clock, Briefcase, GraduationCap, Phone, Award, Wrench } from 'lucide-react';

const AdminApplications = () => {
  const [applications, setApplications] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAppForView, setSelectedAppForView] = useState<any>(null);

  const fetchApplications = async () => {
    try {
      const res = await api.get('/api/applications');
      setApplications(res.data);
    } catch (error) {
      console.error('Failed to fetch applications', error);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      await api.put(`/api/applications/${id}/status`, { status: newStatus });
      fetchApplications();
    } catch (error) {
      console.error('Failed to update status', error);
      alert('Failed to update status');
    }
  };

  const handleDownloadResume = async (appId: string, fileName: string) => {
    try {
      const response = await api.get(`/api/applications/${appId}/resume`, {
        responseType: 'blob'
      });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', fileName || 'resume.pdf');
      document.body.appendChild(link);
      link.click();
      link.parentNode?.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Failed to download resume', error);
      alert('Failed to download resume. It may not have been uploaded.');
    }
  };

  const filteredApps = applications.filter((app: any) => 
    app.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    app.user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    app.job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    app.job.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* HEADER ROW */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
        <div>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 800, margin: 0, color: '#0F172A' }}>Candidate Applications Review</h2>
          <div style={{ fontSize: '0.75rem', color: '#64748B' }}>Review student submissions and update recruitment pipeline statuses</div>
        </div>
      </div>

      {/* SEARCH BAR */}
      <div className="coursue-card" style={{ padding: '0.65rem 0.85rem', marginBottom: '0.85rem' }}>
        <div style={{ position: 'relative', width: '100%' }}>
          <Search size={15} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }} />
          <input 
            type="text"
            className="coursue-search-input"
            placeholder="Filter applications by candidate name, email, or job title..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            style={{ borderRadius: '8px', paddingLeft: '2.3rem', fontSize: '0.78125rem' }}
          />
        </div>
      </div>

      {/* APPLICATIONS TABLE CARD */}
      <div className="coursue-card" style={{ flex: 1, padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <div style={{ overflowY: 'auto', flex: 1 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#F8FAFC', borderBottom: '1px solid #E2E8F0', fontSize: '0.68rem', textTransform: 'uppercase', color: '#64748B', letterSpacing: '0.05em' }}>
                <th style={{ textAlign: 'left', padding: '0.75rem 0.95rem' }}>Applicant Candidate</th>
                <th style={{ textAlign: 'left', padding: '0.75rem 0.95rem' }}>Applied Job Role</th>
                <th style={{ textAlign: 'left', padding: '0.75rem 0.95rem' }}>Company</th>
                <th style={{ textAlign: 'left', padding: '0.75rem 0.95rem' }}>Applied Date</th>
                <th style={{ textAlign: 'left', padding: '0.75rem 0.95rem' }}>Recruitment Status</th>
                <th style={{ textAlign: 'left', padding: '0.75rem 0.95rem' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredApps.map((app: any) => {
                const avatarUrl = app.user?.profile?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80';
                return (
                  <tr key={app.id} style={{ borderBottom: '1px solid #F1F5F9' }}>
                    <td style={{ padding: '0.75rem 0.95rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                        <img src={avatarUrl} alt="Avatar" style={{ width: 34, height: 34, borderRadius: '50%', objectFit: 'cover', border: '1px solid #CBD5E1' }} />
                        <div>
                          <div style={{ fontWeight: 700, color: '#0F172A', fontSize: '0.8125rem' }}>{app.user.name}</div>
                          <div style={{ fontSize: '0.7rem', color: '#64748B' }}>{app.user.email}</div>
                        </div>
                      </div>
                    </td>

                    <td style={{ padding: '0.75rem 0.95rem', fontWeight: 700, color: '#334155', fontSize: '0.78125rem' }}>
                      {app.job.title}
                    </td>

                    <td style={{ padding: '0.75rem 0.95rem', color: '#475569', fontSize: '0.78125rem' }}>
                      {app.job.company}
                    </td>



                    <td style={{ padding: '0.75rem 0.95rem', color: '#64748B', fontSize: '0.72rem' }}>
                      {new Date(app.createdAt).toLocaleDateString()}
                    </td>

                    <td style={{ padding: '0.75rem 0.95rem' }}>
                      <select 
                        value={app.status} 
                        onChange={(e) => handleStatusChange(app.id, e.target.value)}
                        style={{
                          padding: '0.3rem 0.65rem',
                          borderRadius: '9999px',
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          border: '1px solid #CBD5E1',
                          cursor: 'pointer',
                          backgroundColor: app.status === 'Hired' || app.status === 'Shortlisted' ? '#D1FAE5' : app.status === 'Reviewing' ? '#FEF3C7' : app.status === 'Rejected' ? '#FEE2E2' : '#DBEAFE',
                          color: app.status === 'Hired' || app.status === 'Shortlisted' ? '#065F46' : app.status === 'Reviewing' ? '#92400E' : app.status === 'Rejected' ? '#991B1B' : '#1E40AF',
                        }}
                      >
                        <option value="Applied">Applied</option>
                        <option value="Reviewing">Reviewing</option>
                        <option value="Shortlisted">Shortlisted</option>
                        <option value="Rejected">Rejected</option>
                        <option value="Hired">Hired</option>
                      </select>
                    </td>

                    <td style={{ padding: '0.75rem 0.95rem' }}>
                      <button 
                        onClick={() => setSelectedAppForView(app)}
                        style={{ background: 'none', border: 'none', color: '#6366F1', cursor: 'pointer', padding: '0.2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'opacity 0.2s' }}
                        onMouseOver={(e) => e.currentTarget.style.opacity = '0.7'}
                        onMouseOut={(e) => e.currentTarget.style.opacity = '1'}
                        title="View Full Application"
                      >
                        <Eye size={16} />
                      </button>
                    </td>
                  </tr>
                );
              })}

              {filteredApps.length === 0 && (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', padding: '2.5rem', color: '#64748B', fontSize: '0.8125rem' }}>
                    No candidate applications submitted yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* VIEW APPLICATION MODAL */}
      {selectedAppForView && (
        <div className="light-modal-overlay" style={{ zIndex: 1000, position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(15, 23, 42, 0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="light-dialog" style={{ background: '#FFF', width: '100%', maxWidth: '600px', borderRadius: '12px', padding: '1.75rem', maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid #E2E8F0', paddingBottom: '1rem', marginBottom: '1.25rem' }}>
              <div>
                <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#6366F1', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Application Details</span>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0F172A', margin: '0.15rem 0 0 0' }}>{selectedAppForView.user?.name}</h3>
                <div style={{ fontSize: '0.8125rem', color: '#64748B', display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '0.2rem', flexWrap: 'wrap' }}>
                  <span>{selectedAppForView.user?.email}</span>
                  <span>•</span>
                  <span><Phone size={11} style={{ display: 'inline', marginRight: '2px' }} /> {selectedAppForView.user?.candidateProfile?.phone || 'No phone'}</span>
                  <span>•</span>
                  <span>Applied for <strong style={{ color: '#334155' }}>{selectedAppForView.job?.title}</strong></span>
                </div>
              </div>
              <button type="button" onClick={() => setSelectedAppForView(null)} style={{ background: 'none', border: 'none', color: '#94A3B8', cursor: 'pointer', padding: '0.2rem' }}>
                <X size={18} />
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.25rem' }}>
              <div style={{ background: '#F8FAFC', padding: '0.85rem', borderRadius: '8px', border: '1px solid #E2E8F0', gridColumn: '1 / -1' }}>
                <div style={{ fontSize: '0.65rem', fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.15rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Award size={11} /> Professional Title / Headline</div>
                <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#334155' }}>{selectedAppForView.user?.candidateProfile?.headline || 'Not provided'}</div>
              </div>
              <div style={{ background: '#F8FAFC', padding: '0.85rem', borderRadius: '8px', border: '1px solid #E2E8F0' }}>
                <div style={{ fontSize: '0.65rem', fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.15rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}><GraduationCap size={11} /> Degree / Branch</div>
                <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#334155' }}>{selectedAppForView.degree || 'Not provided'}</div>
              </div>
              <div style={{ background: '#F8FAFC', padding: '0.85rem', borderRadius: '8px', border: '1px solid #E2E8F0' }}>
                <div style={{ fontSize: '0.65rem', fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.15rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Calendar size={11} /> Batch</div>
                <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#334155' }}>{selectedAppForView.batch || 'Not provided'}</div>
              </div>
              <div style={{ background: '#F8FAFC', padding: '0.85rem', borderRadius: '8px', border: '1px solid #E2E8F0' }}>
                <div style={{ fontSize: '0.65rem', fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.15rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Briefcase size={11} /> Experience</div>
                <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#334155' }}>{selectedAppForView.experience || 'Fresher'}</div>
              </div>
              <div style={{ background: '#F8FAFC', padding: '0.85rem', borderRadius: '8px', border: '1px solid #E2E8F0' }}>
                <div style={{ fontSize: '0.65rem', fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.15rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Clock size={11} /> Notice Period</div>
                <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#334155' }}>{selectedAppForView.noticePeriod || 'Immediate'}</div>
              </div>
              <div style={{ background: '#F8FAFC', padding: '0.85rem', borderRadius: '8px', border: '1px solid #E2E8F0', gridColumn: '1 / -1' }}>
                <div style={{ fontSize: '0.65rem', fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.15rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Wrench size={11} /> Skills</div>
                <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#334155', display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                  {selectedAppForView.user?.candidateProfile?.skills?.length ? selectedAppForView.user.candidateProfile.skills.map((skill: string, index: number) => (
                    <span key={index} style={{ background: '#E0E7FF', color: '#4F46E5', padding: '0.15rem 0.5rem', borderRadius: '99px', fontSize: '0.72rem' }}>{skill}</span>
                  )) : 'Not provided'}
                </div>
              </div>
            </div>

            {selectedAppForView.coverLetter && (
              <div style={{ marginBottom: '1.25rem' }}>
                <div style={{ fontSize: '0.65rem', fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}><BookOpen size={11} /> Cover Letter</div>
                <div style={{ background: '#F8FAFC', padding: '0.85rem', borderRadius: '8px', border: '1px solid #E2E8F0', fontSize: '0.78125rem', color: '#475569', lineHeight: 1.5, whiteSpace: 'pre-wrap' }}>
                  {selectedAppForView.coverLetter}
                </div>
              </div>
            )}

            <div style={{ borderTop: '1px solid #E2E8F0', paddingTop: '1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: '0.65rem', fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>Attached Resume</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#0F172A', fontSize: '0.8125rem', fontWeight: 600 }}>
                  <FileText size={14} color="#6366F1" /> {selectedAppForView.resumeFileName || 'Resume.pdf'}
                </div>
              </div>
              <button 
                onClick={() => handleDownloadResume(selectedAppForView.id, selectedAppForView.resumeFileName || 'resume.pdf')}
                style={{ background: '#6366F1', color: '#FFFFFF', border: 'none', borderRadius: '6px', padding: '0.5rem 1rem', fontSize: '0.78125rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.4rem', transition: 'background 0.2s' }}
                onMouseOver={(e) => e.currentTarget.style.background = '#4F46E5'}
                onMouseOut={(e) => e.currentTarget.style.background = '#6366F1'}
              >
                Download PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminApplications;
