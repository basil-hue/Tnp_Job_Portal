import { jobRepository } from '../repositories/job.repository.js';
import type { JobFilterOptions } from '../repositories/job.repository.js';
import { Prisma } from '@prisma/client';

export class JobService {
  async createJob(data: Prisma.JobCreateInput) {
    return jobRepository.create(data);
  }

  async updateJob(id: string, data: Prisma.JobUpdateInput) {
    return jobRepository.update(id, data);
  }

  async deleteJob(id: string) {
    return jobRepository.delete(id);
  }

  async getAllJobs() {
    return jobRepository.findAll({ orderBy: { createdAt: 'desc' } });
  }

  async getPaginatedJobs(params: {
    search?: string | undefined;
    category?: string | undefined;
    employmentType?: string | undefined;
    experience?: string | undefined;
    sortBy?: 'newest' | 'salary_high_low' | 'title_asc' | undefined;
    page?: number | undefined;
    limit?: number | undefined;
  }) {
    const page = Math.max(1, Number(params.page) || 1);
    const limit = Math.max(1, Math.min(50, Number(params.limit) || 6));
    const skip = (page - 1) * limit;

    const filterOptions: JobFilterOptions = {
      search: params.search,
      category: params.category,
      employmentType: params.employmentType,
      experience: params.experience,
      sortBy: params.sortBy,
      skip,
      take: limit
    };

    const [jobs, totalRecords] = await Promise.all([
      jobRepository.findFiltered(filterOptions),
      jobRepository.countFiltered(filterOptions)
    ]);

    const totalPages = Math.ceil(totalRecords / limit) || 1;

    return {
      jobs,
      pagination: {
        total: totalRecords,
        page,
        limit,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1
      },
      categories: ['All Categories', 'Engineering', 'Design & Frontend', 'Product', 'Management', 'Marketing', 'Data & AI'],
      employmentTypes: ['All Types', 'Full-Time', 'Part-Time', 'Contract', 'Internship', 'Remote']
    };
  }
}

export const jobService = new JobService();
