import React, { useEffect, useState } from 'react';
import api from '../api/client';
import { 
  Edit2, 
  Trash2, 
  Plus, 
  Search, 
  Briefcase, 
  Building, 
  MapPin, 
  DollarSign, 
  Star, 
  X, 
  Check, 
  Save, 
  Layers, 
  Clock,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  AlertTriangle,
  Filter,
  CheckCircle2
} from 'lucide-react';

const CATEGORY_OPTIONS = [
  'All Categories',
  'Engineering',
  'Design & Frontend',
  'Product',
  'Management',
  'Marketing',
  'Data & AI'
];

const EMPLOYMENT_TYPE_OPTIONS = [
  'All Types',
  'Full-Time',
  'Part-Time',
  'Contract',
  'Internship',
  'Remote'
];

const EXPERIENCE_OPTIONS = [
  'All Experience',
  '0-2 Years',
  '2-5 Years',
  '5+ Years',
  'Lead / Executive'
];

interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

const AdminJobs = () => {
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedEmploymentType, setSelectedEmploymentType] = useState('All Types');
  const [selectedExperience, setSelectedExperience] = useState('All Experience');
  const [sortBy, setSortBy] = useState<'newest' | 'salary_high_low' | 'title_asc'>('newest');

  // Pagination States
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(6);
  const [pagination, setPagination] = useState<PaginationMeta>({
    total: 0,
    page: 1,
    limit: 6,
    totalPages: 1,
    hasNextPage: false,
    hasPrevPage: false
  });

  // Modal & Form States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState<any>(null);
  const [saving, setSaving] = useState(false);

  // Delete Confirmation Modal States
  const [deleteConfirmJob, setDeleteConfirmJob] = useState<any | null>(null);
  const [deleting, setDeleting] = useState(false);
  
  const [formData, setFormData] = useState({
    title: '', description: '', company: '', location: '', 
    category: 'Engineering', experience: '0-2 Years', salary: '$90,000 / yr', employmentType: 'Full-Time', featured: false
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState('');

  // Fetch Paginated & Filtered Jobs Directly From Database Endpoint
  const fetchJobs = async () => {
    setLoading(true);
    try {
      const params: any = {
        page,
        limit,
        sortBy
      };

      if (searchTerm.trim()) params.search = searchTerm.trim();
      if (selectedCategory !== 'All Categories') params.category = selectedCategory;
      if (selectedEmploymentType !== 'All Types') params.employmentType = selectedEmploymentType;
      if (selectedExperience !== 'All Experience') params.experience = selectedExperience;

      const res = await api.get('/api/jobs', { params });

      if (res.data?.jobs) {
        setJobs(res.data.jobs);
        if (res.data.pagination) {
          setPagination(res.data.pagination);
        }
      } else if (Array.isArray(res.data)) {
        setJobs(res.data);
        setPagination({
          total: res.data.length,
          page: 1,
          limit: res.data.length || 6,
          totalPages: 1,
          hasNextPage: false,
          hasPrevPage: false
        });
      }
    } catch (err) {
      console.error('Failed to fetch jobs for Admin Portal', err);
    } finally {
      setLoading(false);
    }
  };

  // Re-fetch when any filter, search term, sort, page or limit changes
  useEffect(() => {
    fetchJobs();
  }, [searchTerm, selectedCategory, selectedEmploymentType, selectedExperience, sortBy, page, limit]);

  // Check if filters are active
  const hasActiveFilters = 
    searchTerm.trim() !== '' || 
    selectedCategory !== 'All Categories' || 
    selectedEmploymentType !== 'All Types' || 
    selectedExperience !== 'All Experience' || 
    sortBy !== 'newest';

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All Categories');
    setSelectedEmploymentType('All Types');
    setSelectedExperience('All Experience');
    setSortBy('newest');
    setPage(1);
  };

  // Pagination display indices
  const startIndex = Math.min((pagination.page - 1) * pagination.limit + 1, pagination.total);
  const endIndex = Math.min(pagination.page * pagination.limit, pagination.total);

  // Form Validation Logic
  const validateForm = () => {
    const errors: Record<string, string> = {};

    if (!formData.title.trim()) {
      errors.title = 'Job title is required';
    } else if (formData.title.trim().length < 3) {
      errors.title = 'Job title must be at least 3 characters long';
    }

    if (!formData.company.trim()) {
      errors.company = 'Company name is required';
    } else if (formData.company.trim().length < 2) {
      errors.company = 'Company name must be at least 2 characters long';
    }

    if (!formData.location.trim()) {
      errors.location = 'Location is required';
    }

    if (!formData.category.trim()) {
      errors.category = 'Please select a job category';
    }

    if (!formData.employmentType.trim()) {
      errors.employmentType = 'Please select an employment type';
    }

    if (!formData.experience.trim()) {
      errors.experience = 'Experience required is needed';
    }

    if (!formData.salary.trim()) {
      errors.salary = 'Salary package is required';
    }

    if (!formData.description.trim()) {
      errors.description = 'Job description is required';
    } else if (formData.description.trim().length < 15) {
      errors.description = 'Description must be at least 15 characters long';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleOpenModal = (job: any = null) => {
    setFormErrors({});
    setServerError('');
    if (job) {
      setEditingJob(job);
      setFormData({
        title: job.title || '',
        description: job.description || '',
        company: job.company || '',
        location: job.location || '',
        category: job.category || 'Engineering',
        experience: job.experience || '0-2 Years',
        salary: job.salary || '$90,000 / yr',
        employmentType: job.employmentType || 'Full-Time',
        featured: !!job.featured
      });
    } else {
      setEditingJob(null);
      setFormData({
        title: '', 
        description: '', 
        company: '', 
        location: '', 
        category: 'Engineering', 
        experience: '0-2 Years', 
        salary: '$90,000 / yr', 
        employmentType: 'Full-Time', 
        featured: false
      });
    }
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError('');

    if (!validateForm()) {
      return;
    }

    setSaving(true);
    try {
      if (editingJob) {
        await api.put(`/api/jobs/${editingJob.id}`, formData);
      } else {
        await api.post('/api/jobs', formData);
      }
      setIsModalOpen(false);
      await fetchJobs();
    } catch (error: any) {
      console.error('Failed to save job', error);
      setServerError(error.response?.data?.message || 'Failed to save job posting. Please check your inputs.');
    } finally {
      setSaving(false);
    }
  };

  // Open Delete Confirmation Popup Modal
  const handlePromptDelete = (job: any) => {
    setDeleteConfirmJob(job);
  };

  // Confirm Delete Action Handler
  const handleConfirmDelete = async () => {
    if (!deleteConfirmJob) return;
    setDeleting(true);
    try {
      await api.delete(`/api/jobs/${deleteConfirmJob.id}`);
      setDeleteConfirmJob(null);
      await fetchJobs();
    } catch (error) {
      console.error('Failed to delete job', error);
      alert('Failed to delete job. Please try again.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '0.75rem', overflow: 'hidden' }}>
      
      {/* PAGE TITLE HEADER ROW */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 800, margin: 0, color: '#0F172A' }}>Job Postings Management</h2>
          <div style={{ fontSize: '0.75rem', color: '#64748B' }}>Create, edit, feature, and publish placement openings to candidates</div>
        </div>

        <button 
          onClick={() => handleOpenModal()} 
          className="light-btn light-btn-primary" 
          style={{ background: '#6366F1', padding: '0.45rem 0.95rem', fontSize: '0.78125rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}
        >
          <Plus size={15}/> Post New Role
        </button>
      </div>

      {/* TOP HORIZONTAL FILTER CONTROL BAR */}
      <div className="coursue-card" style={{ padding: '0.85rem 1.15rem', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        
        {/* TOP ROW: SEARCH INPUT + DROPDOWN SELECTORS */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
          
          {/* 1. KEYWORD SEARCH */}
          <div style={{ position: 'relative', flex: '1 1 240px', minWidth: '200px' }}>
            <Search size={15} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }} />
            <input 
              type="text"
              className="coursue-search-input"
              style={{ paddingLeft: '2.3rem', fontSize: '0.8125rem', height: '38px', borderRadius: '10px', width: '100%' }}
              placeholder="Search by role, company, or location..."
              value={searchTerm}
              onChange={e => { setSearchTerm(e.target.value); setPage(1); }}
            />
            {searchTerm && (
              <button 
                onClick={() => { setSearchTerm(''); setPage(1); }} 
                style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#94A3B8', cursor: 'pointer' }}
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* 2. CATEGORY DROPDOWN */}
          <div style={{ flex: '0 0 auto' }}>
            <select 
              className="light-input"
              style={{ height: '38px', borderRadius: '10px', fontSize: '0.78125rem', fontWeight: 600, padding: '0 0.85rem', background: '#F8FAFC', border: '1px solid #E2E8F0' }}
              value={selectedCategory}
              onChange={e => { setSelectedCategory(e.target.value); setPage(1); }}
            >
              {CATEGORY_OPTIONS.map(cat => (
                <option key={cat} value={cat}>{cat === 'All Categories' ? '📁 All Categories' : cat}</option>
              ))}
            </select>
          </div>

          {/* 3. EXPERIENCE LEVEL DROPDOWN */}
          <div style={{ flex: '0 0 auto' }}>
            <select 
              className="light-input"
              style={{ height: '38px', borderRadius: '10px', fontSize: '0.78125rem', fontWeight: 600, padding: '0 0.85rem', background: '#F8FAFC', border: '1px solid #E2E8F0' }}
              value={selectedExperience}
              onChange={e => { setSelectedExperience(e.target.value); setPage(1); }}
            >
              {EXPERIENCE_OPTIONS.map(exp => (
                <option key={exp} value={exp}>{exp === 'All Experience' ? '🎓 All Experience' : exp}</option>
              ))}
            </select>
          </div>

          {/* 4. EMPLOYMENT TYPE DROPDOWN */}
          <div style={{ flex: '0 0 auto' }}>
            <select 
              className="light-input"
              style={{ height: '38px', borderRadius: '10px', fontSize: '0.78125rem', fontWeight: 600, padding: '0 0.85rem', background: '#F8FAFC', border: '1px solid #E2E8F0' }}
              value={selectedEmploymentType}
              onChange={e => { setSelectedEmploymentType(e.target.value); setPage(1); }}
            >
              {EMPLOYMENT_TYPE_OPTIONS.map(type => (
                <option key={type} value={type}>{type === 'All Types' ? '💼 All Types' : type}</option>
              ))}
            </select>
          </div>

          {/* 5. SORT BY DROPDOWN */}
          <div style={{ flex: '0 0 auto' }}>
            <select 
              className="light-input"
              style={{ height: '38px', borderRadius: '10px', fontSize: '0.78125rem', fontWeight: 600, padding: '0 0.85rem', background: '#F8FAFC', border: '1px solid #E2E8F0' }}
              value={sortBy}
              onChange={e => { setSortBy(e.target.value as any); setPage(1); }}
            >
              <option value="newest">⚡ Newest First</option>
              <option value="salary_high_low">💰 Highest Salary</option>
              <option value="title_asc">🔤 Title (A-Z)</option>
            </select>
          </div>

          {/* 6. RESET BUTTON */}
          {hasActiveFilters && (
            <button 
              onClick={handleResetFilters}
              style={{ height: '38px', padding: '0 0.85rem', borderRadius: '10px', background: '#FEF2F2', color: '#EF4444', border: '1px solid #FCA5A5', fontSize: '0.78125rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.35rem' }}
              title="Reset all filters"
            >
              <RotateCcw size={13} /> Reset
            </button>
          )}
        </div>

        {/* BOTTOM ROW: RESULTS STATS & ACTIVE FILTER CHIPS */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.45rem', borderTop: '1px solid #F1F5F9', flexWrap: 'wrap', gap: '0.5rem' }}>
          <div style={{ fontSize: '0.8125rem', fontWeight: 700, color: '#0F172A' }}>
            {loading ? (
              <span style={{ color: '#94A3B8' }}>Loading job postings...</span>
            ) : pagination.total > 0 ? (
              <span>Showing <strong style={{ color: '#6366F1' }}>{startIndex} - {endIndex}</strong> of <strong style={{ color: '#0F172A' }}>{pagination.total}</strong> Admin Job Openings</span>
            ) : (
              <span style={{ color: '#EF4444' }}>0 job postings match your filters</span>
            )}
          </div>

          {/* ACTIVE FILTER CHIPS */}
          {hasActiveFilters && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', alignItems: 'center' }}>
              {searchTerm.trim() && (
                <span style={{ background: '#EEF2FF', color: '#6366F1', border: '1px solid #C7D2FE', padding: '0.15rem 0.5rem', borderRadius: '9999px', fontSize: '0.7rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  "{searchTerm}" <X size={11} style={{ cursor: 'pointer' }} onClick={() => setSearchTerm('')} />
                </span>
              )}
              {selectedCategory !== 'All Categories' && (
                <span style={{ background: '#EEF2FF', color: '#6366F1', border: '1px solid #C7D2FE', padding: '0.15rem 0.5rem', borderRadius: '9999px', fontSize: '0.7rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  Category: {selectedCategory} <X size={11} style={{ cursor: 'pointer' }} onClick={() => setSelectedCategory('All Categories')} />
                </span>
              )}
              {selectedExperience !== 'All Experience' && (
                <span style={{ background: '#FEF3C7', color: '#B45309', border: '1px solid #FDE68A', padding: '0.15rem 0.5rem', borderRadius: '9999px', fontSize: '0.7rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  Exp: {selectedExperience} <X size={11} style={{ cursor: 'pointer' }} onClick={() => setSelectedExperience('All Experience')} />
                </span>
              )}
              {selectedEmploymentType !== 'All Types' && (
                <span style={{ background: '#ECFDF5', color: '#059669', border: '1px solid #A7F3D0', padding: '0.15rem 0.5rem', borderRadius: '9999px', fontSize: '0.7rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  Type: {selectedEmploymentType} <X size={11} style={{ cursor: 'pointer' }} onClick={() => setSelectedEmploymentType('All Types')} />
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* JOBS GRID AREA */}
      <div style={{ flex: 1, overflowY: 'auto', paddingRight: '0.1rem' }}>
        {loading ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '0.85rem' }}>
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="coursue-card" style={{ height: '220px', padding: '1rem', animation: 'pulse 1.5s infinite' }}>
                <div style={{ height: '20px', background: '#F1F5F9', borderRadius: '4px', width: '60%', marginBottom: '0.5rem' }}></div>
                <div style={{ height: '14px', background: '#F8FAFC', borderRadius: '4px', width: '40%', marginBottom: '1rem' }}></div>
                <div style={{ height: '60px', background: '#F8FAFC', borderRadius: '4px', width: '100%' }}></div>
              </div>
            ))}
          </div>
        ) : jobs.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '0.85rem' }}>
            {jobs.map((job: any, idx: number) => {
              const coverImages = [
                'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80',
                'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=600&q=80',
                'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=80'
              ];
              return (
                <div key={job.id} className="coursue-card" style={{ display: 'flex', flexDirection: 'column', padding: '0.85rem', borderRadius: '16px' }}>
                  <div style={{ position: 'relative', height: '110px', borderRadius: '10px', overflow: 'hidden', marginBottom: '0.65rem' }}>
                    <img src={coverImages[idx % coverImages.length]} alt="Cover" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    {job.featured && (
                      <span style={{ position: 'absolute', top: 8, right: 8, background: '#FEF3C7', color: '#D97706', border: '1px solid #FDE68A', padding: '0.15rem 0.45rem', borderRadius: '9999px', fontSize: '0.65rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                        <Star size={10} fill="#D97706" /> Featured
                      </span>
                    )}
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                    <div style={{ fontSize: '0.65rem', fontWeight: 700, color: '#6366F1', background: '#F1F3FE', padding: '0.12rem 0.4rem', borderRadius: '4px' }}>
                      {job.category || 'ENGINEERING'}
                    </div>
                    <span style={{ fontSize: '0.65rem', fontWeight: 700, color: '#059669', background: '#ECFDF5', padding: '0.12rem 0.4rem', borderRadius: '9999px' }}>
                      {job.employmentType || 'Full-Time'}
                    </span>
                  </div>

                  <h3 style={{ margin: '0 0 0.2rem 0', fontSize: '0.875rem', fontWeight: 700, color: '#0F172A' }}>{job.title}</h3>
                  <div style={{ fontSize: '0.72rem', color: '#64748B', marginBottom: '0.45rem' }}>
                    {job.company} &middot; {job.location}
                  </div>

                  <p style={{ fontSize: '0.72rem', color: '#475569', lineHeight: 1.4, marginBottom: '0.65rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {job.description}
                  </p>

                  <div style={{ marginTop: 'auto', display: 'flex', gap: '0.5rem', borderTop: '1px solid #F1F5F9', paddingTop: '0.55rem' }}>
                    <button onClick={() => handleOpenModal(job)} className="light-btn light-btn-outline" style={{ flex: 1, padding: '0.3rem', fontSize: '0.72rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.2rem' }}>
                      <Edit2 size={12}/> Edit
                    </button>
                    <button onClick={() => handlePromptDelete(job)} className="light-btn" style={{ flex: 1, padding: '0.3rem', fontSize: '0.72rem', background: '#FEE2E2', color: '#DC2626', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.2rem' }}>
                      <Trash2 size={12}/> Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="coursue-card" style={{ textAlign: 'center', padding: '3rem 1.5rem', color: '#64748B' }}>
            <div style={{ width: 44, height: 44, borderRadius: '50%', background: '#FEF2F2', color: '#EF4444', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 0.75rem auto' }}>
              <Search size={22} />
            </div>
            <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0F172A', margin: '0 0 0.25rem 0' }}>No Job Postings Found</h3>
            <p style={{ fontSize: '0.8125rem', margin: '0 0 1rem 0' }}>Try broadening your search query or reset your active filters.</p>
            <button onClick={handleResetFilters} className="light-btn light-btn-outline" style={{ margin: '0 auto' }}>
              Reset All Filters
            </button>
          </div>
        )}
      </div>

      {/* PAGINATION CONTROLS FOOTER */}
      {pagination.totalPages > 1 && (
        <div className="coursue-card" style={{ padding: '0.55rem 0.95rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button 
            onClick={() => setPage(prev => Math.max(1, prev - 1))}
            disabled={!pagination.hasPrevPage}
            style={{
              display: 'flex', alignItems: 'center', gap: '0.3rem',
              padding: '0.35rem 0.75rem', borderRadius: '8px',
              background: pagination.hasPrevPage ? '#FFFFFF' : '#F1F5F9',
              color: pagination.hasPrevPage ? '#6366F1' : '#CBD5E1',
              border: '1px solid #E2E8F0', fontSize: '0.75rem', fontWeight: 700,
              cursor: pagination.hasPrevPage ? 'pointer' : 'not-allowed'
            }}
          >
            <ChevronLeft size={14} /> Previous
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map(p => (
              <button
                key={p}
                onClick={() => setPage(p)}
                style={{
                  width: 28, height: 28, borderRadius: '6px',
                  background: pagination.page === p ? '#6366F1' : '#FFFFFF',
                  color: pagination.page === p ? '#FFFFFF' : '#475569',
                  border: pagination.page === p ? 'none' : '1px solid #E2E8F0',
                  fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer'
                }}
              >
                {p}
              </button>
            ))}
          </div>

          <button 
            onClick={() => setPage(prev => Math.min(pagination.totalPages, prev + 1))}
            disabled={!pagination.hasNextPage}
            style={{
              display: 'flex', alignItems: 'center', gap: '0.3rem',
              padding: '0.35rem 0.75rem', borderRadius: '8px',
              background: pagination.hasNextPage ? '#6366F1' : '#F1F5F9',
              color: pagination.hasNextPage ? '#FFFFFF' : '#CBD5E1',
              border: 'none', fontSize: '0.75rem', fontWeight: 700,
              cursor: pagination.hasNextPage ? 'pointer' : 'not-allowed'
            }}
          >
            Next <ChevronRight size={14} />
          </button>
        </div>
      )}

      {/* CREATE / EDIT JOB MODAL DIALOG WITH FORM VALIDATION */}
      {isModalOpen && (
        <div className="light-modal-overlay">
          <div className="light-dialog" style={{ maxWidth: '650px', padding: '1.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #E2E8F0', paddingBottom: '0.85rem', marginBottom: '1.25rem' }}>
              <div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
                  {editingJob ? 'Edit Job Opening' : 'Post New Job Opening'}
                </h3>
                <div style={{ fontSize: '0.75rem', color: '#64748B', marginTop: '0.15rem' }}>
                  Fill out the position details below with proper validations before publishing.
                </div>
              </div>
              <button type="button" onClick={() => setIsModalOpen(false)} style={{ background: 'none', border: 'none', color: '#94A3B8', cursor: 'pointer' }}><X size={18} /></button>
            </div>

            {/* SERVER ERROR ALERT BANNER */}
            {serverError && (
              <div style={{ background: '#FEE2E2', border: '1px solid #FCA5A5', color: '#DC2626', padding: '0.6rem 0.85rem', borderRadius: '8px', fontSize: '0.78125rem', fontWeight: 600, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <AlertCircle size={16} /> {serverError}
              </div>
            )}

            <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
                
                {/* 1. JOB TITLE */}
                <div style={{ gridColumn: 'span 2' }}>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#334155', marginBottom: '0.3rem' }}>Job Title *</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Senior Fullstack Developer" 
                    value={formData.title} 
                    onChange={e => {
                      setFormData({...formData, title: e.target.value});
                      if (formErrors.title) setFormErrors({...formErrors, title: ''});
                    }} 
                    className="light-input" 
                    style={{ borderColor: formErrors.title ? '#EF4444' : undefined }}
                  />
                  {formErrors.title && <div style={{ color: '#EF4444', fontSize: '0.7rem', fontWeight: 600, marginTop: '0.2rem' }}>{formErrors.title}</div>}
                </div>

                {/* 2. COMPANY */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#334155', marginBottom: '0.3rem' }}>Company *</label>
                  <input 
                    type="text" 
                    placeholder="e.g. TechCorp Inc." 
                    value={formData.company} 
                    onChange={e => {
                      setFormData({...formData, company: e.target.value});
                      if (formErrors.company) setFormErrors({...formErrors, company: ''});
                    }} 
                    className="light-input" 
                    style={{ borderColor: formErrors.company ? '#EF4444' : undefined }}
                  />
                  {formErrors.company && <div style={{ color: '#EF4444', fontSize: '0.7rem', fontWeight: 600, marginTop: '0.2rem' }}>{formErrors.company}</div>}
                </div>

                {/* 3. LOCATION */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#334155', marginBottom: '0.3rem' }}>Location *</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Remote, Bangalore" 
                    value={formData.location} 
                    onChange={e => {
                      setFormData({...formData, location: e.target.value});
                      if (formErrors.location) setFormErrors({...formErrors, location: ''});
                    }} 
                    className="light-input" 
                    style={{ borderColor: formErrors.location ? '#EF4444' : undefined }}
                  />
                  {formErrors.location && <div style={{ color: '#EF4444', fontSize: '0.7rem', fontWeight: 600, marginTop: '0.2rem' }}>{formErrors.location}</div>}
                </div>

                {/* 4. CATEGORY */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#334155', marginBottom: '0.3rem' }}>Category *</label>
                  <select 
                    value={formData.category} 
                    onChange={e => {
                      setFormData({...formData, category: e.target.value});
                      if (formErrors.category) setFormErrors({...formErrors, category: ''});
                    }} 
                    className="light-input"
                    style={{ borderColor: formErrors.category ? '#EF4444' : undefined }}
                  >
                    <option value="Engineering">Engineering</option>
                    <option value="Design & Frontend">Design & Frontend</option>
                    <option value="Product">Product</option>
                    <option value="Management">Management</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Data & AI">Data & AI</option>
                  </select>
                  {formErrors.category && <div style={{ color: '#EF4444', fontSize: '0.7rem', fontWeight: 600, marginTop: '0.2rem' }}>{formErrors.category}</div>}
                </div>

                {/* 5. EMPLOYMENT TYPE */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#334155', marginBottom: '0.3rem' }}>Employment Type *</label>
                  <select 
                    value={formData.employmentType} 
                    onChange={e => {
                      setFormData({...formData, employmentType: e.target.value});
                      if (formErrors.employmentType) setFormErrors({...formErrors, employmentType: ''});
                    }} 
                    className="light-input"
                    style={{ borderColor: formErrors.employmentType ? '#EF4444' : undefined }}
                  >
                    <option value="Full-Time">Full-Time</option>
                    <option value="Part-Time">Part-Time</option>
                    <option value="Contract">Contract</option>
                    <option value="Internship">Internship</option>
                    <option value="Remote">Remote</option>
                  </select>
                  {formErrors.employmentType && <div style={{ color: '#EF4444', fontSize: '0.7rem', fontWeight: 600, marginTop: '0.2rem' }}>{formErrors.employmentType}</div>}
                </div>

                {/* 6. EXPERIENCE REQUIRED */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#334155', marginBottom: '0.3rem' }}>Experience Required *</label>
                  <select 
                    value={formData.experience} 
                    onChange={e => {
                      setFormData({...formData, experience: e.target.value});
                      if (formErrors.experience) setFormErrors({...formErrors, experience: ''});
                    }} 
                    className="light-input"
                    style={{ borderColor: formErrors.experience ? '#EF4444' : undefined }}
                  >
                    <option value="0-2 Years">0-2 Years (Freshers / Junior)</option>
                    <option value="2-5 Years">2-5 Years (Mid Level)</option>
                    <option value="5+ Years">5+ Years (Senior Level)</option>
                    <option value="Lead / Executive">Lead / Executive</option>
                  </select>
                  {formErrors.experience && <div style={{ color: '#EF4444', fontSize: '0.7rem', fontWeight: 600, marginTop: '0.2rem' }}>{formErrors.experience}</div>}
                </div>

                {/* 7. SALARY PACKAGE */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#334155', marginBottom: '0.3rem' }}>Salary Package *</label>
                  <input 
                    type="text" 
                    placeholder="e.g. $100,000 / yr" 
                    value={formData.salary} 
                    onChange={e => {
                      setFormData({...formData, salary: e.target.value});
                      if (formErrors.salary) setFormErrors({...formErrors, salary: ''});
                    }} 
                    className="light-input"
                    style={{ borderColor: formErrors.salary ? '#EF4444' : undefined }}
                  />
                  {formErrors.salary && <div style={{ color: '#EF4444', fontSize: '0.7rem', fontWeight: 600, marginTop: '0.2rem' }}>{formErrors.salary}</div>}
                </div>

                {/* 8. JOB DESCRIPTION */}
                <div style={{ gridColumn: 'span 2' }}>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#334155', marginBottom: '0.3rem' }}>Job Description *</label>
                  <textarea 
                    placeholder="Describe key responsibilities and tech stack requirements (minimum 15 characters)..." 
                    value={formData.description} 
                    onChange={e => {
                      setFormData({...formData, description: e.target.value});
                      if (formErrors.description) setFormErrors({...formErrors, description: ''});
                    }} 
                    className="light-input" 
                    style={{ height: '80px', resize: 'vertical', borderColor: formErrors.description ? '#EF4444' : undefined }} 
                  />
                  {formErrors.description && <div style={{ color: '#EF4444', fontSize: '0.7rem', fontWeight: 600, marginTop: '0.2rem' }}>{formErrors.description}</div>}
                </div>
              </div>

              {/* FEATURE TOGGLE */}
              <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', padding: '0.65rem 0.85rem', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontSize: '0.78125rem', fontWeight: 700, color: '#0F172A' }}>Feature this Job Role</div>
                  <div style={{ fontSize: '0.7rem', color: '#64748B' }}>Highlights role on the candidate placement portal</div>
                </div>
                <input 
                  type="checkbox" 
                  checked={formData.featured} 
                  onChange={e => setFormData({...formData, featured: e.target.checked})}
                  style={{ width: '16px', height: '16px', cursor: 'pointer', accentColor: '#6366F1' }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.65rem', borderTop: '1px solid #E2E8F0', paddingTop: '0.85rem' }}>
                <button type="button" onClick={() => setIsModalOpen(false)} className="light-btn light-btn-outline">Cancel</button>
                <button type="submit" className="light-btn light-btn-primary" disabled={saving} style={{ background: '#6366F1', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Save size={14} /> {saving ? 'Saving...' : editingJob ? 'Update Job Posting' : 'Publish Job Opening'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CUSTOM DELETE CONFIRMATION POPUP MODAL */}
      {deleteConfirmJob && (
        <div className="light-modal-overlay">
          <div className="light-dialog" style={{ maxWidth: '450px', padding: '1.75rem', textAlign: 'center' }}>
            
            {/* RED WARNING ICON */}
            <div style={{ width: 56, height: 56, borderRadius: '50%', background: '#FEF2F2', color: '#EF4444', border: '1px solid #FCA5A5', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem auto' }}>
              <AlertTriangle size={28} />
            </div>

            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0F172A', margin: '0 0 0.4rem 0' }}>
              Delete Job Opening?
            </h3>

            <p style={{ fontSize: '0.8125rem', color: '#475569', lineHeight: 1.5, margin: '0 0 1.25rem 0' }}>
              Are you sure you want to permanently delete <strong style={{ color: '#0F172A' }}>"{deleteConfirmJob.title}"</strong> at <strong style={{ color: '#0F172A' }}>{deleteConfirmJob.company}</strong>?
              <br />
              <span style={{ fontSize: '0.72rem', color: '#DC2626', fontWeight: 600, marginTop: '0.4rem', display: 'block', background: '#FEE2E2', padding: '0.35rem 0.65rem', borderRadius: '6px' }}>
                ⚠️ This action cannot be undone and will delete all associated candidate applications.
              </span>
            </p>

            {/* ACTION BUTTONS */}
            <div style={{ display: 'flex', gap: '0.65rem', justifyContent: 'center' }}>
              <button 
                type="button"
                onClick={() => setDeleteConfirmJob(null)}
                disabled={deleting}
                className="light-btn light-btn-outline"
                style={{ flex: 1, padding: '0.5rem 1rem' }}
              >
                Cancel
              </button>

              <button 
                type="button"
                onClick={handleConfirmDelete}
                disabled={deleting}
                className="light-btn"
                style={{ flex: 1, padding: '0.5rem 1rem', background: '#EF4444', color: '#FFFFFF', border: 'none', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.35rem', cursor: deleting ? 'not-allowed' : 'pointer' }}
              >
                <Trash2 size={15} /> {deleting ? 'Deleting...' : 'Yes, Delete Job'}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminJobs;
