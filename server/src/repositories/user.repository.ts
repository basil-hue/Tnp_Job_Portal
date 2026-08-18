import prisma from '../utils/prisma.js';
import { Prisma } from '@prisma/client';

export interface UpdateCandidateProfileInput {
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

export class UserRepository {
  async findByEmail(email: string) {
    return prisma.user.findUnique({
      where: { email },
      include: { candidateProfile: true }
    });
  }

  async findById(id: string) {
    return prisma.user.findUnique({
      where: { id },
      include: { candidateProfile: true }
    });
  }

  async createCandidate(data: { email: string; password: string; name: string }) {
    return prisma.user.create({
      data: {
        email: data.email,
        password: data.password,
        name: data.name,
        role: 'CANDIDATE',
        candidateProfile: {
          create: {}
        }
      },
      include: { candidateProfile: true }
    });
  }

  async updateCandidateProfile(userId: string, data: UpdateCandidateProfileInput) {
    if (data.name) {
      await prisma.user.update({
        where: { id: userId },
        data: { name: data.name }
      });
    }

    const profileData: Prisma.CandidateProfileUncheckedUpdateInput = {};
    if (data.headline !== undefined) profileData.headline = data.headline;
    if (data.phone !== undefined) profileData.phone = data.phone;
    if (data.bio !== undefined) profileData.bio = data.bio;
    if (data.degree !== undefined) profileData.degree = data.degree;
    if (data.batch !== undefined) profileData.batch = data.batch;
    if (data.avatarUrl !== undefined) profileData.avatarUrl = data.avatarUrl;
    if (data.resumeUrl !== undefined) profileData.resumeUrl = data.resumeUrl;
    if (data.skills !== undefined) profileData.skills = data.skills;

    const createPayload: Prisma.CandidateProfileUncheckedCreateInput = {
      userId,
      degree: data.degree || 'B.Tech CS',
      batch: data.batch || '2026 Batch',
      skills: data.skills || []
    };
    if (data.headline !== undefined) createPayload.headline = data.headline;
    if (data.phone !== undefined) createPayload.phone = data.phone;
    if (data.bio !== undefined) createPayload.bio = data.bio;
    if (data.avatarUrl !== undefined) createPayload.avatarUrl = data.avatarUrl;
    if (data.resumeUrl !== undefined) createPayload.resumeUrl = data.resumeUrl;

    await prisma.candidateProfile.upsert({
      where: { userId },
      update: profileData,
      create: createPayload
    });

    return prisma.user.findUnique({
      where: { id: userId },
      include: { candidateProfile: true }
    });
  }

  async count(where?: Prisma.UserWhereInput) {
    return prisma.user.count({
      ...(where ? { where } : {})
    });
  }
}

export const userRepository = new UserRepository();
