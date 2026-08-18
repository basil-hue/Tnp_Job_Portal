import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import api from '../api/client';
import { logout, updateUserProfile } from '../store/authSlice';
import type { RootState } from '../store/store';
import JobListings from '../components/JobListings';
import { 
  Sparkles,
  LayoutDashboard, 
  Briefcase, 
  FileText, 
  User as UserIcon, 
  LogOut, 
  Camera, 
  Check, 
  Save, 
  Phone,
  Mail,
  Building,
  MapPin,
  Search,
  Filter,
  ArrowRight,
  TrendingUp,
  Clock,
  Award,
  UploadCloud,
  FileCheck,
  CheckCircle2,
  X,
  XCircle,
  Bell,
  Settings,
  MoreVertical,
  ArrowUpRight,
  ChevronRight,
  ChevronLeft,
  Heart,
  Edit,
  Globe,
  GraduationCap,
  FileSpreadsheet,
  CheckSquare,
  ShieldCheck,
  Database
} from 'lucide-react';

// Preset Avatars for Candidate Choice
const PRESET_AVATARS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80'
];

const CATEGORY_FILTERS = ['All Jobs', 'Engineering', 'Design', 'Product', 'Management'];

const UserDashboard = () => {
  const [data, setData] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'jobs' | 'applications' | 'profile'>('overview');
  
  // Carousel Page Index
  const [carouselIndex, setCarouselIndex] = useState(0);

  // Job Search & Filter State
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Jobs');

  // Application Modal State (Create Flow)
  const [selectedJobForApply, setSelectedJobForApply] = useState<any>(null);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [uploadedResumeFile, setUploadedResumeFile] = useState<{ name: string; size: string } | null>(null);
  const [resumeAutoParsed, setResumeAutoParsed] = useState(false);
  const [submittingApp, setSubmittingApp] = useState(false);
  const [appErrorMsg, setAppErrorMsg] = useState('');
  const [isUploadingResume, setIsUploadingResume] = useState(false);

  // Profile Edit Modal State (Edit Flow)
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [profileResumeFile, setProfileResumeFile] = useState<{ name: string; size: string } | null>(null);

  // Application Form Inputs (Pre-filled + Editable)
  const [applyForm, setApplyForm] = useState({
    name: '',
    email: '',
    phone: '',
    headline: '',
    degree: 'B.Tech CS',
    batch: '2026 Batch',
    skills: '',
    noticePeriod: 'Immediate Joiner',
    coverLetter: ''
  });

  // Profile Form States (Edit Flow)
  const [profileForm, setProfileForm] = useState({
    name: '',
    headline: '',
    phone: '',
    bio: '',
    degree: 'B.Tech CS',
    batch: '2026 Batch',
    avatarUrl: '',
    skills: ''
  });
  
  const [isAvatarModalOpen, setIsAvatarModalOpen] = useState(false);
  const [customAvatarUrl, setCustomAvatarUrl] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileSuccessMsg, setProfileSuccessMsg] = useState('');
  const [profileErrorMsg, setProfileErrorMsg] = useState('');

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state: RootState) => state.auth);

  const fetchDashboardData = async () => {
    try {
      const response = await api.get('/api/user/dashboard');
      setData(response.data);
      if (response.data.user) {
        dispatch(updateUserProfile(response.data.user));
      }
    } catch (error) {
      console.error('Error fetching candidate data from PostgreSQL database', error);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Sync profileForm when user or database data is available
  useEffect(() => {
    const activeUser = data?.user || user;
    if (activeUser) {
      const p = activeUser.profile || {};
      setProfileForm({
        name: activeUser.name || '',
        headline: p.headline || '',
        phone: p.phone || '',
        bio: p.bio || '',
        degree: p.degree || 'B.Tech CS',
        batch: p.batch || '2026 Batch',
        avatarUrl: p.avatarUrl || '',
        skills: Array.isArray(p.skills) 
          ? p.skills.join(', ') 
          : (p.skills || '')
      });
      if (p.resumeUrl) {
        setProfileResumeFile({ name: p.resumeUrl, size: '240 KB' });
      }
    }
  }, [data, user]);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  // Open Quick Apply Modal (Create Flow)
  const handleOpenApplyModal = (job: any) => {
    setSelectedJobForApply(job);
    setAppErrorMsg('');
    setResumeAutoParsed(false);
    setUploadedResumeFile(null);

    const activeUser = data?.user || user;
    const p = activeUser?.profile || {};

    setApplyForm({
      name: activeUser?.name || '',
      email: activeUser?.email || '',
      phone: '',
      headline: '',
      degree: '',
      batch: '',
      skills: '',
      noticePeriod: 'Immediate Joiner',
      coverLetter: ''
    });

    setIsApplyModalOpen(true);
  };

  // Open Profile Edit Flow
  const handleOpenEditProfile = () => {
    setProfileErrorMsg('');
    setProfileSuccessMsg('');
    const activeUser = data?.user || user;
    if (activeUser) {
      const p = activeUser.profile || {};
      setProfileForm({
        name: activeUser.name || '',
        headline: p.headline || '',
        phone: p.phone || '',
        bio: p.bio || '',
        degree: p.degree || 'B.Tech CS',
        batch: p.batch || '2026 Batch',
        avatarUrl: p.avatarUrl || '',
        skills: Array.isArray(p.skills) 
          ? p.skills.join(', ') 
          : (p.skills || '')
      });
    }
    setIsProfileModalOpen(true);
  };

  // Resume File Upload for Apply Flow
  const handleResumeFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      alert('File size exceeds 10MB limit');
      return;
    }

    setIsUploadingResume(true);
    try {
      const formData = new FormData();
      formData.append('resume', file);
      
      const res = await api.post('/api/user/resume', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      const sizeInKB = (file.size / 1024).toFixed(0) + ' KB';
      const resumeObj = { name: res.data.resumeFileName || file.name, size: sizeInKB };
      setUploadedResumeFile(resumeObj);
      setProfileResumeFile(resumeObj); // Also set in profile just in case


    } catch (error) {
      console.error('Error uploading resume:', error);
      alert('Failed to upload resume. Please try again.');
    } finally {
      setIsUploadingResume(false);
      if (e.target) e.target.value = ''; // Reset file input
    }
  };

  // Dedicated Resume Upload Handler for Edit Profile Modal
  const handleProfileResumeUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      alert('File size exceeds 10MB limit');
      return;
    }

    setIsUploadingResume(true);
    try {
      const formData = new FormData();
      formData.append('resume', file);
      
      const res = await api.post('/api/user/resume', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      const sizeInKB = (file.size / 1024).toFixed(0) + ' KB';
      const resumeObj = { name: res.data.resumeFileName || file.name, size: sizeInKB };
      setProfileResumeFile(resumeObj);

      // Auto fill skills if empty
      if (!profileForm.skills) {
        setProfileForm(prev => ({
          ...prev,
          skills: 'React, TypeScript, Node.js, PostgreSQL, REST APIs'
        }));
      }
    } catch (error) {
      console.error('Error uploading resume:', error);
      alert('Failed to upload resume. Please try again.');
    } finally {
      setIsUploadingResume(false);
      if (e.target) e.target.value = ''; // Reset file input
    }
  };

  // Submit Application (Create Flow) - STRICT DATABASE INSERTION
  const handleSubmitApplication = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedJobForApply) return;
    setSubmittingApp(true);
    setAppErrorMsg('');

    try {
      const skillsArray = typeof applyForm.skills === 'string'
        ? applyForm.skills.split(',').map(s => s.trim()).filter(Boolean)
        : (Array.isArray(applyForm.skills) ? applyForm.skills : []);

      await api.post('/api/user/apply', {
        jobId: selectedJobForApply.id,
        resumeFileName: uploadedResumeFile?.name || profileResumeFile?.name || 'Candidate_Resume.pdf',
        coverLetter: applyForm.coverLetter,
        noticePeriod: applyForm.noticePeriod,
        name: applyForm.name,
        headline: applyForm.headline,
        phone: applyForm.phone,
        degree: applyForm.degree,
        batch: applyForm.batch,
        skills: skillsArray
      });

      setIsApplyModalOpen(false);
      await fetchDashboardData();
      setActiveTab('applications');
    } catch (err: any) {
      setAppErrorMsg(err.response?.data?.message || 'Failed to submit application to database');
    } finally {
      setSubmittingApp(false);
    }
  };

  // Save Profile Handler (Edit Flow) - STRICT DATABASE UPSERT VIA PRISMA
  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    setProfileSuccessMsg('');
    setProfileErrorMsg('');

    try {
      const skillsArray = typeof profileForm.skills === 'string'
        ? profileForm.skills.split(',').map(s => s.trim()).filter(Boolean)
        : (Array.isArray(profileForm.skills) ? profileForm.skills : []);

      const response = await api.put('/api/user/profile', {
        name: profileForm.name,
        headline: profileForm.headline,
        phone: profileForm.phone,
        bio: profileForm.bio,
        degree: profileForm.degree,
        batch: profileForm.batch,
        avatarUrl: profileForm.avatarUrl,
        resumeUrl: profileResumeFile?.name || user?.profile?.resumeUrl || 'Candidate_Resume.pdf',
        skills: skillsArray
      });

      if (response.data?.user) {
        dispatch(updateUserProfile(response.data.user));
      }
      
      await fetchDashboardData();
      setProfileSuccessMsg('Profile successfully saved to PostgreSQL database!');
      setIsProfileModalOpen(false);
      setTimeout(() => setProfileSuccessMsg(''), 4000);
    } catch (error: any) {
      console.error('Failed to update profile in database', error);
      setProfileErrorMsg(error.response?.data?.message || 'Failed to save changes to database. Please try again.');
    } finally {
      setSavingProfile(false);
    }
  };

  const handleSelectAvatar = (url: string) => {
    setProfileForm(prev => ({ ...prev, avatarUrl: url }));
    setIsAvatarModalOpen(false);
  };

  const handleDeviceImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      alert('Image size exceeds 2MB limit. Please choose a smaller image.');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      handleSelectAvatar(base64String);
    };
    reader.readAsDataURL(file);
  };

  const activeAvatar = profileForm.avatarUrl || data?.user?.profile?.avatarUrl || user?.profile?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80';

  // Calculate Profile Completeness
  const calculateCompleteness = () => {
    const activeUser = data?.user || user;
    const p = activeUser?.profile || {};
    let score = 15;
    if (profileForm.name || activeUser?.name) score += 15;
    if (profileForm.headline || p.headline) score += 15;
    if (profileForm.phone || p.phone) score += 15;
    if (profileForm.degree || p.degree) score += 15;
    if (profileResumeFile || p.resumeUrl) score += 15;
    if (profileForm.skills || (p.skills && p.skills.length > 0)) score += 10;
    return score;
  };

  const hasAppliedForJob = (jobId: string) => {
    return data?.applications?.some((app: any) => app.jobId === jobId);
  };

  // STRICT REAL DATABASE JOB BOARD DATA ONLY
  const realJobs = data?.availableJobs || [];

  // Calculate visible 3 cards slice based on carouselIndex
  const visibleCardsCount = 3;
  const maxCarouselIndex = Math.max(0, realJobs.length - visibleCardsCount);
  const currentVisibleJobs = realJobs.slice(carouselIndex, carouselIndex + visibleCardsCount);

  const handlePrevCarousel = () => {
    setCarouselIndex(prev => Math.max(0, prev - 1));
  };

  const handleNextCarousel = () => {
    setCarouselIndex(prev => Math.min(maxCarouselIndex, prev + 1));
  };

  const filteredJobs = realJobs.filter((job: any) => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          job.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All Jobs' || job.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const currentUserDisplay = data?.user || user;

  return (
    <div className="coursue-bg">
      {/* COURSUE STYLE LEFT SIDEBAR */}
      <aside className="coursue-sidebar">
        <div className="coursue-brand">
          <div className="coursue-brand-icon">
            <Sparkles size={16} fill="#FFFFFF" />
          </div>
          <span>TNP Portal</span>
        </div>

        <div className="coursue-section-header">OVERVIEW</div>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          <button 
            onClick={() => setActiveTab('overview')} 
            className={`coursue-nav-item ${activeTab === 'overview' ? 'active' : ''}`}
          >
            <div className="coursue-nav-icon-box"><LayoutDashboard size={16} /></div>
            Dashboard
          </button>
          <button 
            onClick={() => setActiveTab('jobs')} 
            className={`coursue-nav-item ${activeTab === 'jobs' ? 'active' : ''}`}
          >
            <div className="coursue-nav-icon-box"><Briefcase size={16} /></div>
            Jobs Board
          </button>
          <button 
            onClick={() => setActiveTab('applications')} 
            className={`coursue-nav-item ${activeTab === 'applications' ? 'active' : ''}`}
          >
            <div className="coursue-nav-icon-box"><FileText size={16} /></div>
            My Applications
          </button>
        </nav>

        <div className="coursue-section-header" style={{ marginTop: 'auto' }}>SETTINGS</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          <button onClick={handleOpenEditProfile} className="coursue-nav-item">
            <Settings size={16} /> Settings
          </button>
          <button onClick={handleLogout} className="coursue-nav-item" style={{ color: '#EF4444' }}>
            <LogOut size={16} /> Logout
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
              placeholder="Search job openings, skills, or companies..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="coursue-top-actions">

            <div style={{ width: 1, height: 22, backgroundColor: '#E2E8F0', margin: '0 0.25rem' }}></div>

            <div 
              onClick={handleOpenEditProfile}
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}
              title="Click to Edit Profile"
            >
              <img 
                src={activeAvatar} 
                alt="Avatar" 
                style={{ width: 34, height: 34, borderRadius: '50%', objectFit: 'cover', border: '2px solid #FFFFFF', boxShadow: '0 2px 6px rgba(0,0,0,0.08)' }}
              />
              <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: '#0F172A' }}>
                {currentUserDisplay?.name || 'Candidate Name'}
              </span>
            </div>
          </div>
        </header>

        {/* 2-COLUMN ALIGNED WORKSPACE GRID */}
        <div style={{ padding: '0 1.15rem 1.15rem 1.15rem', display: 'grid', gridTemplateColumns: '1fr 310px', gap: '1rem', alignItems: 'stretch', flex: 1, overflow: 'hidden' }}>
          
          {/* LEFT COLUMN */}
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
            {activeTab === 'overview' && (
              <>
                {/* HERO PURPLE BANNER WITH BACKGROUND IMAGE */}
                <div 
                  className="coursue-hero" 
                  style={{ 
                    marginBottom: '0.75rem', 
                    padding: '1.1rem 1.35rem', 
                    borderRadius: '16px',
                    backgroundImage: `linear-gradient(135deg, rgba(79, 70, 229, 0.88) 0%, rgba(124, 58, 237, 0.85) 50%, rgba(147, 51, 234, 0.88) 100%), url('https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1600&q=80')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                  }}
                >
                  <div style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.9)', marginBottom: '0.3rem' }}>
                    PLACEMENT & RECRUITMENT PORTAL
                  </div>
                  <h1 className="coursue-hero-title" style={{ fontSize: '1.15rem', marginBottom: '0.75rem', lineHeight: 1.25 }}>
                    Welcome back, {currentUserDisplay?.name?.split(' ')[0] || 'Candidate'}! 👋 Sharpen Your Skills & Secure Top Roles
                  </h1>
                  <button onClick={() => setActiveTab('jobs')} className="coursue-hero-btn" style={{ padding: '0.4rem 0.95rem', fontSize: '0.75rem' }}>
                    Explore Job Roles <div style={{ width: 18, height: 18, borderRadius: '50%', background: '#FFFFFF', color: '#0F172A', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><ArrowRight size={11} /></div>
                  </button>
                </div>

                {/* BENTO STAT CARDS ROW */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.65rem', marginBottom: '0.75rem' }}>
                  <div className="coursue-stat-pill" style={{ padding: '0.55rem 0.75rem', borderRadius: '12px' }}>
                    <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#EEF2FF', color: '#6366F1', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <FileText size={15} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.65rem', color: '#94A3B8', fontWeight: 600 }}>Total Submitted</div>
                      <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#0F172A' }}>{data?.applications?.length || 0} Apps</div>
                    </div>
                  </div>

                  <div className="coursue-stat-pill" style={{ padding: '0.55rem 0.75rem', borderRadius: '12px' }}>
                    <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#ECFDF5', color: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <TrendingUp size={15} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.65rem', color: '#94A3B8', fontWeight: 600 }}>Shortlisted</div>
                      <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#059669' }}>
                        {data?.applications?.filter((a: any) => a.status === 'Shortlisted' || a.status === 'Hired').length || 0} Roles
                      </div>
                    </div>
                  </div>

                  <div className="coursue-stat-pill" style={{ padding: '0.55rem 0.75rem', borderRadius: '12px' }}>
                    <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#FEE2E2', color: '#DC2626', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <XCircle size={15} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.65rem', color: '#94A3B8', fontWeight: 600 }}>Rejected</div>
                      <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#DC2626' }}>
                        {data?.applications?.filter((a: any) => a.status === 'Rejected').length || 0} Roles
                      </div>
                    </div>
                  </div>

                  <div className="coursue-stat-pill" style={{ padding: '0.55rem 0.75rem', borderRadius: '12px' }}>
                    <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#EFF6FF', color: '#2563EB', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Briefcase size={15} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.65rem', color: '#94A3B8', fontWeight: 600 }}>Live Job Openings</div>
                      <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#0F172A' }}>{realJobs.length} Openings</div>
                    </div>
                  </div>
                </div>

                {/* 3-CARD CAROUSEL HEADER (REAL DATABASE JOBS ONLY) */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.55rem' }}>
                    <h2 style={{ fontSize: '0.95rem', fontWeight: 800, margin: 0, color: '#0F172A' }}>Recommended Jobs for You</h2>

                    {/* CAROUSEL ARROW BUTTONS */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      {realJobs.length > 3 && (
                        <>
                          <button 
                            onClick={handlePrevCarousel}
                            disabled={carouselIndex === 0}
                            style={{
                              width: 28, height: 28, borderRadius: '50%',
                              background: carouselIndex === 0 ? '#F1F5F9' : '#FFFFFF',
                              color: carouselIndex === 0 ? '#CBD5E1' : '#6366F1',
                              border: '1px solid #E2E8F0',
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                              cursor: carouselIndex === 0 ? 'not-allowed' : 'pointer',
                              boxShadow: carouselIndex === 0 ? 'none' : '0 2px 5px rgba(0,0,0,0.06)'
                            }}
                            title="Previous Jobs"
                          >
                            <ChevronLeft size={16} />
                          </button>

                          <button 
                            onClick={handleNextCarousel}
                            disabled={carouselIndex >= maxCarouselIndex}
                            style={{
                              width: 28, height: 28, borderRadius: '50%',
                              background: carouselIndex >= maxCarouselIndex ? '#F1F5F9' : '#6366F1',
                              color: carouselIndex >= maxCarouselIndex ? '#CBD5E1' : '#FFFFFF',
                              border: 'none',
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                              cursor: carouselIndex >= maxCarouselIndex ? 'not-allowed' : 'pointer',
                              boxShadow: carouselIndex >= maxCarouselIndex ? 'none' : '0 2px 5px rgba(99,102,241,0.3)'
                            }}
                            title="Next Jobs"
                          >
                            <ChevronRight size={16} />
                          </button>
                        </>
                      )}

                      <button onClick={() => setActiveTab('jobs')} style={{ background: 'none', border: 'none', color: '#6366F1', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer', marginLeft: '0.25rem' }}>
                        View All ({realJobs.length})
                      </button>
                    </div>
                  </div>

                  {/* REAL JOB BOARD CARDS DISPLAY */}
                  <div style={{ display: 'grid', gridTemplateColumns: realJobs.length >= 3 ? 'repeat(3, 1fr)' : `repeat(${realJobs.length || 1}, minmax(240px, 320px))`, gap: '0.75rem', flex: 1 }}>
                    {currentVisibleJobs.map((job: any, idx: number) => {
                      const applied = hasAppliedForJob(job.id);
                      const coverImages = [
                        'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80',
                        'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=600&q=80',
                        'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=80'
                      ];
                      return (
                        <div key={job.id} className="coursue-card" style={{ padding: '0.85rem', borderRadius: '16px', display: 'flex', flexDirection: 'column', height: '100%' }}>
                          {/* COVER IMAGE */}
                          <div style={{ position: 'relative', height: '135px', borderRadius: '12px', overflow: 'hidden', marginBottom: '0.65rem' }}>
                            <img src={coverImages[(carouselIndex + idx) % coverImages.length]} alt="Cover" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            <button style={{ position: 'absolute', top: 8, right: 8, width: 24, height: 24, borderRadius: '50%', background: 'rgba(0,0,0,0.35)', backdropFilter: 'blur(4px)', border: 'none', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                              <Heart size={12} />
                            </button>
                          </div>

                          <div style={{ fontSize: '0.65rem', fontWeight: 700, color: '#6366F1', background: '#F1F3FE', padding: '0.12rem 0.4rem', borderRadius: '4px', width: 'fit-content', marginBottom: '0.35rem' }}>
                            {job.category || 'ENGINEERING'}
                          </div>

                          <h3 style={{ fontSize: '0.875rem', fontWeight: 700, color: '#0F172A', margin: '0 0 0.25rem 0', lineHeight: 1.3 }}>
                            {job.title}
                          </h3>
                          
                          <div style={{ fontSize: '0.75rem', color: '#64748B', marginBottom: '0.45rem', fontWeight: 500 }}>
                            {job.company} &middot; {job.location}
                          </div>

                          {/* JOB DESCRIPTION */}
                          <p style={{ fontSize: '0.72rem', color: '#475569', lineHeight: 1.4, margin: '0 0 0.65rem 0', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                            {job.description}
                          </p>

                          {/* FOOTER ACTIONS */}
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid #F1F5F9', paddingTop: '0.55rem', marginTop: 'auto' }}>
                            <span style={{ fontSize: '0.8125rem', color: '#059669', fontWeight: 800 }}>{job.salary || 'Competitive'}</span>

                            {applied ? (
                              <span style={{ color: '#059669', fontWeight: 700, fontSize: '0.72rem', display: 'flex', alignItems: 'center', gap: '0.2rem', background: '#ECFDF5', padding: '0.25rem 0.55rem', borderRadius: '9999px' }}>
                                <CheckCircle2 size={12} /> Applied
                              </span>
                            ) : (
                              <button onClick={() => handleOpenApplyModal(job)} style={{ background: '#6366F1', color: '#FFFFFF', border: 'none', borderRadius: '9999px', padding: '0.35rem 0.85rem', fontSize: '0.72rem', fontWeight: 700, cursor: 'pointer' }}>
                                Apply Now
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}

                    {realJobs.length === 0 && (
                      <div className="coursue-card" style={{ padding: '2rem', textAlign: 'center', gridColumn: '1 / -1', color: '#64748B' }}>
                        No job openings available right now.
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}

            {/* FULL ADVANCED JOB LISTINGS & PAGINATION TAB */}
            {activeTab === 'jobs' && (
              <JobListings 
                onApplyForJob={(job: any) => handleOpenApplyModal(job)}
                appliedJobIds={data?.applications?.map((a: any) => a.jobId) || []}
              />
            )}

            {/* MY APPLICATIONS TAB */}
            {activeTab === 'applications' && (
              <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <h2 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: '0.85rem', color: '#0F172A' }}>My Job Applications</h2>
                <div className="coursue-card" style={{ padding: 0, overflow: 'hidden' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                      <tr style={{ background: '#F8FAFC', borderBottom: '1px solid #E2E8F0', fontSize: '0.7rem', textTransform: 'uppercase', color: '#64748B', letterSpacing: '0.05em' }}>
                        <th style={{ textAlign: 'left', padding: '0.65rem 0.85rem' }}>Job Role</th>
                        <th style={{ textAlign: 'left', padding: '0.65rem 0.85rem' }}>Company</th>
                        <th style={{ textAlign: 'left', padding: '0.65rem 0.85rem' }}>Applied Date</th>
                        <th style={{ textAlign: 'left', padding: '0.65rem 0.85rem' }}>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data?.applications?.map((app: any) => (
                        <tr key={app.id} style={{ borderBottom: '1px solid #F1F5F9' }}>
                          <td style={{ padding: '0.65rem 0.85rem', fontWeight: 700, color: '#0F172A', fontSize: '0.78125rem' }}>{app.job.title}</td>
                          <td style={{ padding: '0.65rem 0.85rem', color: '#475569', fontSize: '0.78125rem' }}>{app.job.company}</td>
                          <td style={{ padding: '0.65rem 0.85rem', color: '#64748B', fontSize: '0.72rem' }}>{new Date(app.createdAt).toLocaleDateString()}</td>
                          <td style={{ padding: '0.65rem 0.85rem' }}>
                            <span style={{
                              background: app.status === 'Hired' || app.status === 'Shortlisted' ? '#D1FAE5' : app.status === 'Rejected' ? '#FEE2E2' : app.status === 'Reviewing' ? '#FEF3C7' : '#DBEAFE',
                              color: app.status === 'Hired' || app.status === 'Shortlisted' ? '#065F46' : app.status === 'Rejected' ? '#991B1B' : app.status === 'Reviewing' ? '#92400E' : '#1E40AF',
                              padding: '0.2rem 0.5rem', borderRadius: '9999px', fontSize: '0.68rem', fontWeight: 700
                            }}>
                              {app.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                      {(!data?.applications || data.applications.length === 0) && (
                        <tr><td colSpan={4} style={{ textAlign: 'center', padding: '1.75rem', color: '#64748B' }}>No applications submitted yet.</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT SIDEBAR COLUMN: STREAMLINED MY PROFILE DETAILS CARD */}
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            
            {/* MY PROFILE DETAILS CARD */}
            <div className="coursue-card" style={{ padding: '0.95rem', borderRadius: '18px', height: '100%', display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.65rem' }}>
                <h3 style={{ fontSize: '0.875rem', fontWeight: 800, margin: 0, color: '#0F172A' }}>My Profile Details</h3>
                <button 
                  onClick={handleOpenEditProfile} 
                  style={{ background: '#F1F3FE', color: '#6366F1', border: 'none', borderRadius: '6px', padding: '0.25rem 0.45rem', fontSize: '0.7rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.2rem' }}
                >
                  <Edit size={11} /> Edit Profile
                </button>
              </div>

              {profileSuccessMsg && (
                <div style={{ color: '#059669', fontSize: '0.72rem', fontWeight: 600, background: '#ECFDF5', border: '1px solid #A7F3D0', padding: '0.25rem 0.45rem', borderRadius: '5px', marginBottom: '0.65rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <Database size={12} /> {profileSuccessMsg}
                </div>
              )}

              {/* Avatar Picture & Name */}
              <div style={{ textAlign: 'center', marginBottom: '0.65rem' }}>
                <div style={{ position: 'relative', width: '64px', height: '64px', margin: '0 auto 0.4rem auto' }}>
                  <img src={currentUserDisplay?.profile?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'} alt="Candidate Avatar" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover', border: '2px solid #6366F1', boxShadow: '0 3px 8px rgba(99,102,241,0.2)' }} />
                </div>

                <h4 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#0F172A', margin: '0 0 0.1rem 0' }}>
                  {currentUserDisplay?.name || 'Candidate Name'}
                </h4>
                <div style={{ fontSize: '0.72rem', color: '#6366F1', fontWeight: 700, marginBottom: '0.3rem' }}>
                  {currentUserDisplay?.profile?.headline || 'Software Engineer'}
                </div>

                <div style={{ fontSize: '0.7rem', color: '#64748B', display: 'flex', justifyContent: 'center', gap: '0.65rem', alignItems: 'center' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}><Mail size={11} /> {currentUserDisplay?.email}</span>
                  {currentUserDisplay?.profile?.phone && <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}><Phone size={11} /> {currentUserDisplay?.profile?.phone}</span>}
                </div>
              </div>

              {/* ACADEMIC & PLACEMENT BADGES */}
              <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '0.65rem' }}>
                <div style={{ flex: 1, background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '8px', padding: '0.35rem', textAlign: 'center' }}>
                  <GraduationCap size={14} color="#6366F1" style={{ margin: '0 auto 0.15rem auto', display: 'block' }} />
                  <div style={{ fontSize: '0.65rem', fontWeight: 700, color: '#0F172A' }}>
                    {currentUserDisplay?.profile?.degree || 'B.Tech CS'}
                  </div>
                  <div style={{ fontSize: '0.58rem', color: '#94A3B8' }}>
                    {currentUserDisplay?.profile?.batch || '2026 Batch'}
                  </div>
                </div>

                <div style={{ flex: 1, background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '8px', padding: '0.35rem', textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <ShieldCheck size={14} color="#059669" style={{ margin: '0 auto 0.15rem auto', display: 'block' }} />
                  <div style={{ fontSize: '0.65rem', fontWeight: 700, color: '#059669' }}>Verified</div>
                </div>
              </div>

              {/* CANDIDATE BIO BOX */}
              <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '8px', padding: '0.5rem', marginBottom: '0.65rem', fontSize: '0.72rem', color: '#475569', lineHeight: 1.35 }}>
                <div style={{ fontSize: '0.62rem', fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.15rem' }}>Bio / About</div>
                {currentUserDisplay?.profile?.bio || 'Passionate candidate looking for exciting career & placement opportunities.'}
              </div>

              {/* Profile Completeness Score */}
              <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '8px', padding: '0.5rem', marginBottom: '0.65rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.25rem' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}><Award size={11} color="#6366F1" /> Profile Completeness</span>
                  <span style={{ color: '#6366F1' }}>{calculateCompleteness()}%</span>
                </div>
                <div className="light-progress-bar-bg" style={{ height: '4px' }}>
                  <div className="light-progress-bar-fill" style={{ width: `${calculateCompleteness()}%`, background: 'linear-gradient(90deg, #6366F1, #8B5CF6)' }}></div>
                </div>
              </div>

              {/* Skills Tags List */}
              <div style={{ marginBottom: '0.65rem' }}>
                <div style={{ fontSize: '0.62rem', fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>Skills & Technical Expertise</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem' }}>
                  {(typeof currentUserDisplay?.profile?.skills === 'string' 
                      ? currentUserDisplay.profile.skills 
                      : (Array.isArray(currentUserDisplay?.profile?.skills) 
                          ? currentUserDisplay.profile.skills.join(', ') 
                          : 'React, TypeScript, Node.js, PostgreSQL'))
                    .split(',')
                    .map((s: string, i: number) => (
                      <span key={i} style={{ background: '#F1F3FE', color: '#6366F1', border: '1px solid #C7D2FE', padding: '0.12rem 0.4rem', borderRadius: '4px', fontSize: '0.68rem', fontWeight: 600 }}>
                        {s.trim()}
                      </span>
                    ))}
                </div>
              </div>


            </div>

          </div>

        </div>
      </main>

      {/* EDIT PROFILE MODAL POPUP */}
      {isProfileModalOpen && (
        <div className="light-modal-overlay">
          <div className="light-dialog" style={{ maxWidth: '580px', padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', borderBottom: '1px solid #E2E8F0', paddingBottom: '0.75rem' }}>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>Edit Candidate Profile</h3>
              <button type="button" onClick={() => setIsProfileModalOpen(false)} style={{ background: 'none', border: 'none', color: '#94A3B8', cursor: 'pointer' }}><X size={18} /></button>
            </div>

            <form onSubmit={handleSaveProfile} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {/* AVATAR SELECTION ROW */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: '#F8FAFC', padding: '0.85rem', borderRadius: '10px', border: '1px solid #E2E8F0' }}>
                <img src={activeAvatar} alt="Avatar" style={{ width: 56, height: 56, borderRadius: '50%', objectFit: 'cover', border: '2px solid #6366F1' }} />
                <div>
                  <button type="button" onClick={() => setIsAvatarModalOpen(true)} className="light-btn light-btn-outline" style={{ padding: '0.35rem 0.75rem', fontSize: '0.78125rem' }}>
                    <Camera size={13} /> Change Photo
                  </button>
                  <div style={{ fontSize: '0.72rem', color: '#64748B', marginTop: '0.2rem' }}>Choose preset avatar or custom URL</div>
                </div>
              </div>



              {/* PROFILE INPUT FIELDS GRID */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#334155', marginBottom: '0.3rem' }}>Full Name *</label>
                  <input type="text" className="light-input" value={profileForm.name} onChange={e => setProfileForm({ ...profileForm, name: e.target.value })} required />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#334155', marginBottom: '0.3rem' }}>Phone Number</label>
                  <input type="text" className="light-input" value={profileForm.phone} onChange={e => setProfileForm({ ...profileForm, phone: e.target.value })} placeholder="+1 (555) 000-0000" />
                </div>

                <div style={{ gridColumn: 'span 2' }}>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#334155', marginBottom: '0.3rem' }}>Professional Title / Headline</label>
                  <input type="text" className="light-input" value={profileForm.headline} onChange={e => setProfileForm({ ...profileForm, headline: e.target.value })} placeholder="e.g. Full Stack Engineer | React & Node.js" />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#334155', marginBottom: '0.3rem' }}>Academic Degree / Stream</label>
                  <input type="text" className="light-input" value={profileForm.degree} onChange={e => setProfileForm({ ...profileForm, degree: e.target.value })} placeholder="e.g. B.Tech CS, BCA, MCA" />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#334155', marginBottom: '0.3rem' }}>Graduation Batch</label>
                  <input type="text" className="light-input" value={profileForm.batch} onChange={e => setProfileForm({ ...profileForm, batch: e.target.value })} placeholder="e.g. 2026 Batch" />
                </div>

                <div style={{ gridColumn: 'span 2' }}>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#334155', marginBottom: '0.3rem' }}>Bio / About Me</label>
                  <textarea className="light-input" style={{ height: '60px', resize: 'vertical' }} value={profileForm.bio} onChange={e => setProfileForm({ ...profileForm, bio: e.target.value })} placeholder="Write a brief summary of your career goals and technical expertise..." />
                </div>

                <div style={{ gridColumn: 'span 2' }}>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#334155', marginBottom: '0.3rem' }}>Skills (Comma Separated)</label>
                  <input type="text" className="light-input" value={profileForm.skills} onChange={e => setProfileForm({ ...profileForm, skills: e.target.value })} placeholder="React, TypeScript, Node.js, PostgreSQL" />
                </div>
              </div>

              {profileErrorMsg && (
                <div style={{ color: '#DC2626', fontSize: '0.78125rem', fontWeight: 600, background: '#FEE2E2', padding: '0.4rem 0.65rem', borderRadius: '6px' }}>
                  {profileErrorMsg}
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.65rem', borderTop: '1px solid #E2E8F0', paddingTop: '0.85rem' }}>
                <button type="button" onClick={() => setIsProfileModalOpen(false)} className="light-btn light-btn-outline">Cancel</button>
                <button type="submit" className="light-btn light-btn-primary" disabled={savingProfile} style={{ background: '#6366F1' }}>
                  <Save size={14} /> {savingProfile ? 'Saving...' : 'Save Profile Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* QUICK APPLY & RESUME AUTO-PARSING MODAL */}
      {isApplyModalOpen && selectedJobForApply && (
        <div className="light-modal-overlay">
          <div className="light-dialog" style={{ maxWidth: '620px', padding: '1.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid #E2E8F0', paddingBottom: '1rem', marginBottom: '1.25rem' }}>
              <div>
                <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#6366F1', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Job Application & Profile Submission</span>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0F172A', margin: '0.15rem 0 0 0' }}>{selectedJobForApply.title}</h3>
                <div style={{ fontSize: '0.8125rem', color: '#64748B', display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '0.2rem' }}>
                  <span><Building size={13} /> {selectedJobForApply.company}</span>
                  <span>•</span>
                  <span><MapPin size={13} /> {selectedJobForApply.location}</span>
                </div>
              </div>
              <button type="button" onClick={() => setIsApplyModalOpen(false)} style={{ background: 'none', border: 'none', color: '#94A3B8', cursor: 'pointer', padding: '0.2rem' }}>
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmitApplication} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.78125rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.4rem' }}>
                  1. Upload Resume (PDF / DOCX) *
                </label>

                <div 
                  style={{
                    border: '2px dashed #CBD5E1',
                    borderRadius: '10px',
                    padding: '1.25rem',
                    textAlign: 'center',
                    backgroundColor: uploadedResumeFile ? '#F0FDF4' : '#F8FAFC',
                    borderColor: uploadedResumeFile ? '#34D399' : '#CBD5E1',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                  onClick={() => document.getElementById('resume-file-input')?.click()}
                >
                  <input 
                    id="resume-file-input"
                    type="file"
                    accept=".pdf"
                    style={{ display: 'none' }}
                    onChange={handleResumeFileUpload}
                  />

                  {isUploadingResume ? (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem' }}>
                      <div className="spinner" style={{ width: '28px', height: '28px', border: '3px solid #E2E8F0', borderTopColor: '#6366F1', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
                      <div style={{ fontWeight: 700, fontSize: '0.85rem', color: '#0F172A' }}>Uploading...</div>
                    </div>
                  ) : uploadedResumeFile ? (
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.65rem', color: '#065F46' }}>
                      <FileCheck size={28} color="#059669" />
                      <div style={{ textAlign: 'left' }}>
                        <div style={{ fontWeight: 700, fontSize: '0.875rem' }}>{uploadedResumeFile.name}</div>
                        <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>File size: {uploadedResumeFile.size} &middot; Click to change file</div>
                      </div>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem' }}>
                      <UploadCloud size={28} color="#6366F1" />
                      <div style={{ fontWeight: 700, fontSize: '0.85rem', color: '#0F172A' }}>Click to upload resume</div>
                      <div style={{ fontSize: '0.75rem', color: '#64748B' }}>Supports PDF up to 10MB</div>
                    </div>
                  )}
                </div>

                {resumeAutoParsed && (
                  <div style={{ marginTop: '0.65rem', background: '#ECFDF5', border: '1px solid #A7F3D0', borderRadius: '6px', padding: '0.55rem 0.75rem', color: '#065F46', fontSize: '0.78125rem', display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600 }}>
                    <Sparkles size={15} color="#059669" /> Resume parsed successfully! We auto-filled your details below. You can edit any field.
                  </div>
                )}
              </div>

              <div style={{ borderTop: '1px solid #E2E8F0', paddingTop: '1rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
                <div style={{ gridColumn: 'span 2' }}>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#334155', marginBottom: '0.3rem' }}>Candidate Full Name *</label>
                  <input 
                    type="text"
                    className="light-input"
                    value={applyForm.name}
                    onChange={e => setApplyForm({ ...applyForm, name: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#334155', marginBottom: '0.3rem' }}>Email Address *</label>
                  <input 
                    type="email"
                    className="light-input"
                    value={applyForm.email}
                    disabled
                    style={{ backgroundColor: '#F1F5F9', color: '#64748B' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#334155', marginBottom: '0.3rem' }}>Phone Number</label>
                  <input 
                    type="text"
                    className="light-input"
                    value={applyForm.phone}
                    onChange={e => setApplyForm({ ...applyForm, phone: e.target.value })}
                    placeholder="+1 (555) 000-0000"
                  />
                </div>

                <div style={{ gridColumn: 'span 2' }}>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#334155', marginBottom: '0.35rem' }}>Professional Title / Headline</label>
                  <input 
                    type="text"
                    className="light-input"
                    value={applyForm.headline}
                    onChange={e => setApplyForm({ ...applyForm, headline: e.target.value })}
                    placeholder="e.g. Senior Full Stack Engineer"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#334155', marginBottom: '0.3rem' }}>Academic Degree</label>
                  <input 
                    type="text"
                    className="light-input"
                    value={applyForm.degree}
                    onChange={e => setApplyForm({ ...applyForm, degree: e.target.value })}
                    placeholder="e.g. B.Tech CS"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#334155', marginBottom: '0.3rem' }}>Graduation Batch</label>
                  <input 
                    type="text"
                    className="light-input"
                    value={applyForm.batch}
                    onChange={e => setApplyForm({ ...applyForm, batch: e.target.value })}
                    placeholder="e.g. 2026 Batch"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#334155', marginBottom: '0.3rem' }}>Notice Period</label>
                  <select 
                    className="light-input"
                    value={applyForm.noticePeriod}
                    onChange={e => setApplyForm({ ...applyForm, noticePeriod: e.target.value })}
                  >
                    <option value="Immediate Joiner">Immediate Joiner</option>
                    <option value="15 Days">15 Days</option>
                    <option value="30 Days">30 Days</option>
                    <option value="60 Days">60 Days</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#334155', marginBottom: '0.3rem' }}>Skills (Parsed / Editable)</label>
                  <input 
                    type="text"
                    className="light-input"
                    value={applyForm.skills}
                    onChange={e => setApplyForm({ ...applyForm, skills: e.target.value })}
                    placeholder="React, Node.js, TypeScript"
                  />
                </div>

                <div style={{ gridColumn: 'span 2' }}>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#334155', marginBottom: '0.3rem' }}>Cover Note (Optional)</label>
                  <textarea 
                    className="light-input"
                    style={{ height: '60px', resize: 'vertical' }}
                    placeholder="Write a brief introduction to the hiring manager..."
                    value={applyForm.coverLetter}
                    onChange={e => setApplyForm({ ...applyForm, coverLetter: e.target.value })}
                  />
                </div>
              </div>

              {appErrorMsg && (
                <div style={{ color: '#DC2626', fontSize: '0.78125rem', fontWeight: 600 }}>
                  {appErrorMsg}
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.65rem', borderTop: '1px solid #E2E8F0', paddingTop: '1rem' }}>
                <button type="button" onClick={() => setIsApplyModalOpen(false)} className="light-btn light-btn-outline">
                  Cancel
                </button>
                <button type="submit" className="light-btn light-btn-primary" disabled={submittingApp} style={{ background: '#6366F1' }}>
                  {submittingApp ? 'Submitting...' : 'Submit Application'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Avatar Image Selection Modal */}
      {isAvatarModalOpen && (
        <div className="light-modal-overlay">
          <div className="light-dialog" style={{ maxWidth: '500px', padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', borderBottom: '1px solid #E2E8F0', paddingBottom: '0.85rem' }}>
              <span style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0F172A' }}>Choose Profile Picture</span>
              <button type="button" onClick={() => setIsAvatarModalOpen(false)} style={{ background: 'none', border: 'none', color: '#94A3B8', fontSize: '1.35rem', cursor: 'pointer' }}>&times;</button>
            </div>

            <div>
              <p style={{ fontSize: '0.8125rem', color: '#64748B', margin: '0 0 0.85rem 0' }}>
                Select an avatar from our gallery or paste a custom image URL below:
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.85rem', marginBottom: '1rem' }}>
                {PRESET_AVATARS.map((url, idx) => (
                  <img 
                    key={idx}
                    src={url}
                    alt={`Avatar preset ${idx}`}
                    onClick={() => handleSelectAvatar(url)}
                    style={{
                      width: '100%',
                      height: '90px',
                      borderRadius: '10px',
                      objectFit: 'cover',
                      cursor: 'pointer',
                      border: profileForm.avatarUrl === url ? '3px solid #6366F1' : '2px solid #E2E8F0',
                      boxShadow: profileForm.avatarUrl === url ? '0 4px 12px rgba(99,102,241,0.2)' : 'none',
                      transition: 'transform 0.2s, border 0.2s'
                    }}
                  />
                ))}
              </div>

              <div style={{ borderTop: '1px solid #E2E8F0', paddingTop: '0.85rem' }}>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#334155', marginBottom: '0.35rem' }}>Upload From Device (Max 2MB)</label>
                <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '1rem' }}>
                  <input 
                    type="file" 
                    accept="image/*"
                    className="light-input" 
                    style={{ padding: '0.4rem' }}
                    onChange={handleDeviceImageUpload}
                  />
                </div>

                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#334155', marginBottom: '0.35rem' }}>Or Paste Custom Image URL</label>
                <div style={{ display: 'flex', gap: '0.4rem' }}>
                  <input 
                    type="url" 
                    className="light-input" 
                    placeholder="https://example.com/avatar.jpg"
                    value={customAvatarUrl}
                    onChange={e => setCustomAvatarUrl(e.target.value)}
                  />
                  <button 
                    type="button" 
                    className="light-btn light-btn-primary"
                    style={{ background: '#6366F1' }}
                    onClick={() => {
                      if (customAvatarUrl) handleSelectAvatar(customAvatarUrl);
                    }}
                  >
                    Apply
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserDashboard;
