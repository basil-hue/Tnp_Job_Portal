import prisma from '../utils/prisma.js';
import { Prisma } from '@prisma/client';

export interface JobFilterOptions {
  search?: string | undefined;
  category?: string | undefined;
  employmentType?: string | undefined;
  experience?: string | undefined;
  sortBy?: 'newest' | 'salary_high_low' | 'title_asc' | undefined;
  skip?: number | undefined;
  take?: number | undefined;
}

export class JobRepository {
  async create(data: Prisma.JobCreateInput) {
    return prisma.job.create({ data });
  }

  async update(id: string, data: Prisma.JobUpdateInput) {
    return prisma.job.update({
      where: { id },
      data,
    });
  }

  async delete(id: string) {
    return prisma.job.delete({ where: { id } });
  }

  async findById(id: string) {
    return prisma.job.findUnique({ where: { id } });
  }

  async findAll(options?: { take?: number; orderBy?: object }) {
    return prisma.job.findMany({
      ...(options?.take ? { take: options.take } : {}),
      orderBy: options?.orderBy || { createdAt: 'desc' },
    });
  }

  private buildWhereClause(filters: JobFilterOptions): Prisma.JobWhereInput {
    const where: Prisma.JobWhereInput = {};

    if (filters.search && filters.search.trim() !== '') {
      const q = filters.search.trim();
      where.OR = [
        { title: { contains: q, mode: 'insensitive' } },
        { company: { contains: q, mode: 'insensitive' } },
        { location: { contains: q, mode: 'insensitive' } },
        { description: { contains: q, mode: 'insensitive' } },
        { category: { contains: q, mode: 'insensitive' } },
      ];
    }

    if (filters.category && filters.category !== 'All Categories' && filters.category !== 'All Jobs') {
      where.category = { contains: filters.category, mode: 'insensitive' };
    }

    if (filters.employmentType && filters.employmentType !== 'All Types') {
      where.employmentType = { contains: filters.employmentType, mode: 'insensitive' };
    }

    if (filters.experience && filters.experience !== 'All Experience') {
      where.experience = { contains: filters.experience, mode: 'insensitive' };
    }

    return where;
  }

  async findFiltered(options: JobFilterOptions) {
    const where = this.buildWhereClause(options);

    let orderBy: Prisma.JobOrderByWithRelationInput = { createdAt: 'desc' };
    if (options.sortBy === 'salary_high_low') {
      orderBy = { salary: 'desc' };
    } else if (options.sortBy === 'title_asc') {
      orderBy = { title: 'asc' };
    }

    return prisma.job.findMany({
      where,
      orderBy,
      ...(options.skip !== undefined ? { skip: options.skip } : {}),
      ...(options.take !== undefined ? { take: options.take } : {}),
    });
  }

  async countFiltered(options: JobFilterOptions) {
    const where = this.buildWhereClause(options);
    return prisma.job.count({ where });
  }

  async count() {
    return prisma.job.count();
  }
}

export const jobRepository = new JobRepository();
