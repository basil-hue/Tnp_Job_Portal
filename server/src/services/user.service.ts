import { applicationRepository } from '../repositories/application.repository.js';
import { jobRepository } from '../repositories/job.repository.js';
import { userRepository } from '../repositories/user.repository.js';

export interface CandidateProfileUpdateInput {
  name?: string | undefined;
  headline?: string | undefined;
  phone?: string | undefined;
  bio?: string | undefined;
  degree?: string | undefined;
  batch?: string | undefined;
  avatarUrl?: string | undefined;
  resumeUrl?: string | undefined;
  skills?: string[] | undefined;
}

export interface JobApplicationInput {
  jobId: string;
  resumeUrl?: string | undefined;
  resumeFileName?: string | undefined;
  coverLetter?: string | undefined;
  experience?: string | undefined;
  noticePeriod?: string | undefined;
  name?: string | undefined;
  headline?: string | undefined;
  phone?: string | undefined;
  degree?: string | undefined;
  batch?: string | undefined;
  skills?: string[] | undefined;
}

export class UserService {
  async getDashboardData(userId: string) {
    const user = await userRepository.findById(userId);
    const availableJobs = await jobRepository.findAll({ take: 10, orderBy: { createdAt: 'desc' } });
    
    const applications = await applicationRepository.findAll({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      include: {
        job: { select: { title: true, company: true, location: true } }
      }
    });

    return { 
      user: user ? {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        profile: user.candidateProfile
      } : null,
      availableJobs, 
      applications 
    };
  }

  async updateProfile(userId: string, data: CandidateProfileUpdateInput) {
    const updatedUser = await userRepository.updateCandidateProfile(userId, data);
    if (!updatedUser) throw new Error('User not found');

    return {
      id: updatedUser.id,
      email: updatedUser.email,
      name: updatedUser.name,
      role: updatedUser.role,
      profile: updatedUser.candidateProfile
    };
  }

  async applyForJob(userId: string, data: JobApplicationInput) {
    const existing = await applicationRepository.findByUserAndJob(userId, data.jobId);
    if (existing) {
      throw new Error('You have already applied for this job opening');
    }

    // Optionally update user candidate profile if profile details were edited during application
    const profileUpdate: CandidateProfileUpdateInput = {};
    if (data.name !== undefined) profileUpdate.name = data.name;
    if (data.headline !== undefined) profileUpdate.headline = data.headline;
    if (data.phone !== undefined) profileUpdate.phone = data.phone;
    if (data.degree !== undefined) profileUpdate.degree = data.degree;
    if (data.batch !== undefined) profileUpdate.batch = data.batch;
    if (data.skills !== undefined) profileUpdate.skills = data.skills;

    if (Object.keys(profileUpdate).length > 0) {
      await userRepository.updateCandidateProfile(userId, profileUpdate);
    }

    const appPayload: {
      userId: string;
      jobId: string;
      resumeUrl?: string | undefined;
      resumeFileName?: string | undefined;
      resumeData?: Buffer | undefined;
      resumeMimeType?: string | undefined;
      coverLetter?: string | undefined;
      experience?: string | undefined;
      noticePeriod?: string | undefined;
      degree?: string | undefined;
      batch?: string | undefined;
    } = {
      userId,
      jobId: data.jobId
    };

    if (data.resumeUrl !== undefined) appPayload.resumeUrl = data.resumeUrl;
    if (data.resumeFileName !== undefined) appPayload.resumeFileName = data.resumeFileName;
    if (data.coverLetter !== undefined) appPayload.coverLetter = data.coverLetter;
    if (data.experience !== undefined) appPayload.experience = data.experience;
    if (data.noticePeriod !== undefined) appPayload.noticePeriod = data.noticePeriod;
    if (data.degree !== undefined) appPayload.degree = data.degree;
    if (data.batch !== undefined) appPayload.batch = data.batch;

    // Fetch the candidate profile to copy the resumeData and resumeMimeType
    const user = await userRepository.findById(userId);
    if (user?.candidateProfile?.resumeData) {
      appPayload.resumeData = user.candidateProfile.resumeData;
      appPayload.resumeMimeType = user.candidateProfile.resumeMimeType || 'application/pdf';
    }

    const application = await applicationRepository.createApplication(appPayload);

    return application;
  }
}

export const userService = new UserService();
