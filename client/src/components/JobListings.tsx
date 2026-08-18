import { useState, useEffect } from 'react';
import api from '../api/client';
import { 
  Search, 
  RotateCcw, 
  Briefcase, 
  MapPin, 
  Building, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  CheckCircle2, 
  X, 
  SlidersHorizontal,
  ArrowUpDown,
  Heart
} from 'lucide-react';

interface Job {
  id: string;
  title: string;
  description: string;
  company: string;
  location: string;
  category: string;
  experience: string;
  salary: string;
  employmentType: string;
  featured: boolean;
  createdAt: string;
}

interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

interface JobListingsProps {
  onApplyForJob: (job: Job) => void;
  appliedJobIds?: string[];
}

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

const JobListings = ({ onApplyForJob, appliedJobIds = [] }: JobListingsProps) => {
  // Filter States
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedEmploymentType, setSelectedEmploymentType] = useState('All Types');
  const [selectedExperience, setSelectedExperience] = useState('All Experience');
  const [sortBy, setSortBy] = useState<'newest' | 'salary_high_low' | 'title_asc'>('newest');
  
  // Pagination States
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(6);

  // Data & Loading States
  const [jobs, setJobs] = useState<Job[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta>({
    total: 0,
    page: 1,
    limit: 6,
    totalPages: 1,
    hasNextPage: false,
    hasPrevPage: false
  });
  const [loading, setLoading] = useState(true);

  // Preview Drawer Modal
  const [selectedPreviewJob, setSelectedPreviewJob] = useState<Job | null>(null);

  // Fetch Paginated Jobs
  const fetchJobs = async () => {
    setLoading(true);
    try {
      const params: any = {
        page,
        limit,
        sortBy
      };
      if (search.trim()) params.search = search.trim();
      if (selectedCategory !== 'All Categories') params.category = selectedCategory;
      if (selectedEmploymentType !== 'All Types') params.employmentType = selectedEmploymentType;
      if (selectedExperience !== 'All Experience') params.experience = selectedExperience;

      const response = await api.get('/api/jobs', { params });
      setJobs(response.data.jobs || []);
      if (response.data.pagination) {
        setPagination(response.data.pagination);
      }
    } catch (error) {
      console.error('Failed to fetch jobs', error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch when filters or page changes
  useEffect(() => {
    fetchJobs();
  }, [search, selectedCategory, selectedEmploymentType, selectedExperience, sortBy, page, limit]);

  // Reset all filters
  const handleResetFilters = () => {
    setSearch('');
    setSelectedCategory('All Categories');
    setSelectedEmploymentType('All Types');
    setSelectedExperience('All Experience');
    setSortBy('newest');
    setPage(1);
  };

  const hasActiveFilters = 
    search.trim() !== '' || 
    selectedCategory !== 'All Categories' || 
    selectedEmploymentType !== 'All Types' || 
    selectedExperience !== 'All Experience' || 
    sortBy !== 'newest';

  // Calculate start & end index for display string
  const startIndex = Math.min((pagination.page - 1) * pagination.limit + 1, pagination.total);
  const endIndex = Math.min(pagination.page * pagination.limit, pagination.total);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: '0.75rem', overflow: 'hidden' }}>
      
      {/* TOP HORIZONTAL DROPDOWN FILTER BAR */}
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
              placeholder="Search job title, skills, company..."
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}
            />
            {search && (
              <button 
                onClick={() => { setSearch(''); setPage(1); }} 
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

        {/* BOTTOM ROW: RESULTS COUNTER & ACTIVE FILTER CHIPS */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.45rem', borderTop: '1px solid #F1F5F9', flexWrap: 'wrap', gap: '0.5rem' }}>
          <div style={{ fontSize: '0.8125rem', fontWeight: 700, color: '#0F172A' }}>
            {loading ? (
              <span style={{ color: '#94A3B8' }}>Searching openings...</span>
            ) : pagination.total > 0 ? (
              <span>Showing <strong style={{ color: '#6366F1' }}>{startIndex} - {endIndex}</strong> of <strong style={{ color: '#0F172A' }}>{pagination.total}</strong> Job Openings</span>
            ) : (
              <span style={{ color: '#EF4444' }}>0 jobs matched your filter selections</span>
            )}
          </div>

          {/* ACTIVE FILTER CHIPS */}
          {hasActiveFilters && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', alignItems: 'center' }}>
              {search.trim() && (
                <span style={{ background: '#EEF2FF', color: '#6366F1', border: '1px solid #C7D2FE', padding: '0.15rem 0.5rem', borderRadius: '9999px', fontSize: '0.7rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  "{search}" <X size={11} style={{ cursor: 'pointer' }} onClick={() => setSearch('')} />
                </span>
              )}
              {selectedCategory !== 'All Categories' && (
                <span style={{ background: '#EEF2FF', color: '#6366F1', border: '1px solid #C7D2FE', padding: '0.15rem 0.5rem', borderRadius: '9999px', fontSize: '0.7rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  {selectedCategory} <X size={11} style={{ cursor: 'pointer' }} onClick={() => setSelectedCategory('All Categories')} />
                </span>
              )}
              {selectedExperience !== 'All Experience' && (
                <span style={{ background: '#FEF3C7', color: '#B45309', border: '1px solid #FDE68A', padding: '0.15rem 0.5rem', borderRadius: '9999px', fontSize: '0.7rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  {selectedExperience} <X size={11} style={{ cursor: 'pointer' }} onClick={() => setSelectedExperience('All Experience')} />
                </span>
              )}
              {selectedEmploymentType !== 'All Types' && (
                <span style={{ background: '#ECFDF5', color: '#059669', border: '1px solid #A7F3D0', padding: '0.15rem 0.5rem', borderRadius: '9999px', fontSize: '0.7rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  {selectedEmploymentType} <X size={11} style={{ cursor: 'pointer' }} onClick={() => setSelectedEmploymentType('All Types')} />
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* FULL-WIDTH JOB CARDS GRID (3 COLUMNS) */}
      <div style={{ flex: 1, overflowY: 'auto', paddingRight: '0.1rem' }}>
        {loading ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '0.75rem' }}>
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="coursue-card" style={{ height: '220px', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.65rem', animation: 'pulse 1.5s infinite' }}>
                <div style={{ height: '20px', background: '#F1F5F9', borderRadius: '4px', width: '60%' }}></div>
                <div style={{ height: '14px', background: '#F8FAFC', borderRadius: '4px', width: '40%' }}></div>
                <div style={{ height: '50px', background: '#F8FAFC', borderRadius: '4px', width: '100%' }}></div>
              </div>
            ))}
          </div>
        ) : jobs.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '0.75rem' }}>
            {jobs.map((job) => {
              const applied = appliedJobIds.includes(job.id);
              return (
                <div 
                  key={job.id} 
                  className="coursue-card"
                  style={{ padding: '0.95rem', borderRadius: '16px', display: 'flex', flexDirection: 'column', height: '100%', position: 'relative' }}
                >
                  {/* CARD HEADER & CATEGORY BADGE */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.45rem' }}>
                    <span style={{ fontSize: '0.65rem', fontWeight: 700, color: '#6366F1', background: '#F1F3FE', padding: '0.12rem 0.45rem', borderRadius: '4px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      {job.category || 'ENGINEERING'}
                    </span>
                    
                    <span style={{ fontSize: '0.65rem', fontWeight: 700, color: '#059669', background: '#ECFDF5', padding: '0.12rem 0.45rem', borderRadius: '9999px' }}>
                      {job.employmentType || 'Full-Time'}
                    </span>
                  </div>

                  {/* JOB TITLE & COMPANY */}
                  <h3 
                    onClick={() => setSelectedPreviewJob(job)}
                    style={{ fontSize: '0.95rem', fontWeight: 800, color: '#0F172A', margin: '0 0 0.2rem 0', cursor: 'pointer', lineHeight: 1.3 }}
                  >
                    {job.title}
                  </h3>

                  <div style={{ fontSize: '0.75rem', color: '#64748B', display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.55rem', fontWeight: 500 }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}><Building size={12} /> {job.company}</span>
                    <span>&middot;</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}><MapPin size={12} /> {job.location}</span>
                  </div>

                  {/* DESCRIPTION SNIPPET */}
                  <p style={{ fontSize: '0.75rem', color: '#475569', lineHeight: 1.45, margin: '0 0 0.75rem 0', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {job.description}
                  </p>

                  {/* FOOTER METRICS & ACTIONS */}
                  <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid #F1F5F9', paddingTop: '0.65rem' }}>
                    <div>
                      <div style={{ fontSize: '0.8125rem', color: '#059669', fontWeight: 800 }}>{job.salary || 'Competitive'}</div>
                      <div style={{ fontSize: '0.62rem', color: '#94A3B8' }}>{job.experience || '0-2 Years'}</div>
                    </div>

                    <div style={{ display: 'flex', gap: '0.35rem' }}>
                      <button 
                        onClick={() => setSelectedPreviewJob(job)}
                        style={{ background: '#F1F5F9', color: '#475569', border: 'none', borderRadius: '8px', padding: '0.35rem 0.55rem', fontSize: '0.72rem', fontWeight: 700, cursor: 'pointer' }}
                        title="Quick Preview"
                      >
                        Details
                      </button>

                      {applied ? (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.2rem', color: '#059669', fontWeight: 700, fontSize: '0.72rem', background: '#D1FAE5', padding: '0.35rem 0.65rem', borderRadius: '8px' }}>
                          <CheckCircle2 size={12} /> Applied
                        </span>
                      ) : (
                        <button 
                          onClick={() => onApplyForJob(job)}
                          style={{ background: '#6366F1', color: '#FFFFFF', border: 'none', borderRadius: '8px', padding: '0.35rem 0.75rem', fontSize: '0.72rem', fontWeight: 700, cursor: 'pointer' }}
                        >
                          Apply
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="coursue-card" style={{ padding: '3rem 1.5rem', textAlign: 'center', color: '#64748B' }}>
            <div style={{ width: 48, height: 48, borderRadius: '50%', background: '#FEF2F2', color: '#EF4444', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 0.75rem auto' }}>
              <Search size={24} />
            </div>
            <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0F172A', margin: '0 0 0.25rem 0' }}>No Jobs Matched Your Filters</h3>
            <p style={{ fontSize: '0.8125rem', margin: '0 0 1rem 0' }}>Try broadening your search terms or resetting filters.</p>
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

      {/* JOB DETAILS PREVIEW DRAWER / MODAL */}
      {selectedPreviewJob && (
        <div className="light-modal-overlay">
          <div className="light-dialog" style={{ maxWidth: '640px', padding: '1.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid #E2E8F0', paddingBottom: '1rem', marginBottom: '1rem' }}>
              <div>
                <span style={{ fontSize: '0.68rem', fontWeight: 700, color: '#6366F1', background: '#F1F3FE', padding: '0.12rem 0.45rem', borderRadius: '4px', textTransform: 'uppercase' }}>
                  {selectedPreviewJob.category}
                </span>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0F172A', margin: '0.3rem 0 0.15rem 0' }}>{selectedPreviewJob.title}</h2>
                <div style={{ fontSize: '0.8125rem', color: '#64748B', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span><Building size={14} /> {selectedPreviewJob.company}</span>
                  <span>&middot;</span>
                  <span><MapPin size={14} /> {selectedPreviewJob.location}</span>
                </div>
              </div>

              <button onClick={() => setSelectedPreviewJob(null)} style={{ background: 'none', border: 'none', color: '#94A3B8', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>

            {/* QUICK HIGHLIGHTS GRID */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.65rem', marginBottom: '1.15rem' }}>
              <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', padding: '0.55rem', borderRadius: '8px' }}>
                <div style={{ fontSize: '0.65rem', color: '#94A3B8', fontWeight: 600 }}>Offered Compensation</div>
                <div style={{ fontSize: '0.875rem', fontWeight: 800, color: '#059669' }}>{selectedPreviewJob.salary}</div>
              </div>

              <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', padding: '0.55rem', borderRadius: '8px' }}>
                <div style={{ fontSize: '0.65rem', color: '#94A3B8', fontWeight: 600 }}>Employment Type</div>
                <div style={{ fontSize: '0.875rem', fontWeight: 800, color: '#0F172A' }}>{selectedPreviewJob.employmentType}</div>
              </div>

              <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', padding: '0.55rem', borderRadius: '8px' }}>
                <div style={{ fontSize: '0.65rem', color: '#94A3B8', fontWeight: 600 }}>Experience Level</div>
                <div style={{ fontSize: '0.875rem', fontWeight: 800, color: '#6366F1' }}>{selectedPreviewJob.experience}</div>
              </div>
            </div>

            {/* FULL JOB DESCRIPTION */}
            <div style={{ marginBottom: '1.25rem' }}>
              <h4 style={{ fontSize: '0.85rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.4rem' }}>Role Specifications & Description</h4>
              <div style={{ fontSize: '0.8125rem', color: '#334155', lineHeight: 1.6, background: '#F8FAFC', padding: '0.85rem', borderRadius: '10px', border: '1px solid #E2E8F0', whiteSpace: 'pre-line' }}>
                {selectedPreviewJob.description}
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.65rem', borderTop: '1px solid #E2E8F0', paddingTop: '1rem' }}>
              <button type="button" onClick={() => setSelectedPreviewJob(null)} className="light-btn light-btn-outline">
                Close Preview
              </button>

              {appliedJobIds.includes(selectedPreviewJob.id) ? (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', color: '#059669', fontWeight: 700, fontSize: '0.8125rem', background: '#D1FAE5', padding: '0.45rem 1rem', borderRadius: '8px' }}>
                  <CheckCircle2 size={16} /> Application Already Submitted
                </span>
              ) : (
                <button 
                  type="button" 
                  onClick={() => {
                    const jobToApply = selectedPreviewJob;
                    setSelectedPreviewJob(null);
                    onApplyForJob(jobToApply);
                  }}
                  className="light-btn light-btn-primary"
                  style={{ background: '#6366F1' }}
                >
                  Apply Now
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobListings;
