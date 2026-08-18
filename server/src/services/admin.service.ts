import { userRepository } from '../repositories/user.repository.js';
import { jobRepository } from '../repositories/job.repository.js';
import { applicationRepository } from '../repositories/application.repository.js';
import { Role } from '@prisma/client';

export class AdminService {
  async getDashboardStats() {
    const totalUsers = await userRepository.count({ role: Role.CANDIDATE });
    const totalJobs = await jobRepository.count();
    const totalApplications = await applicationRepository.count();
    const totalShortlistedOrHired = await applicationRepository.count({
      status: { in: ['Shortlisted', 'Hired'] }
    });

    const recentApplications = await applicationRepository.findAll({
      take: 5,
      orderBy: { createdAt: 'desc' },
      include: {
        user: { select: { name: true, email: true } },
        job: { select: { title: true, company: true } }
      }
    });

    return {
      stats: { 
        totalUsers, 
        totalJobs, 
        totalApplications,
        totalShortlistedOrHired
      },
      recentApplications
    };
  }

  async getAllApplications() {
    return applicationRepository.findAll({
      orderBy: { createdAt: 'desc' },
      include: {
        user: { 
          select: { 
            name: true, 
            email: true,
            candidateProfile: {
              select: { phone: true, headline: true, skills: true, avatarUrl: true }
            }
          } 
        },
        job: { select: { title: true, company: true } }
      }
    });
  }

  async updateApplicationStatus(id: string, status: string) {
    return applicationRepository.updateStatus(id, status);
  }
}

export const adminService = new AdminService();
