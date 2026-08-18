import prisma from '../utils/prisma.js';

export interface CreateApplicationInput {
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
}

export class ApplicationRepository {
  async findAll(options?: { take?: number; orderBy?: object; include?: object, where?: object }) {
    return prisma.application.findMany({
      ...(options?.where ? { where: options.where } : {}),
      ...(options?.take ? { take: options.take } : {}),
      ...(options?.include ? { include: options.include } : {}),
      orderBy: options?.orderBy || { createdAt: 'desc' },
    });
  }

  async findByUserAndJob(userId: string, jobId: string) {
    return prisma.application.findFirst({
      where: { userId, jobId }
    });
  }

  async createApplication(data: CreateApplicationInput) {
    const appData: any = {
      userId: data.userId,
      jobId: data.jobId,
      status: 'Applied'
    };
    if (data.resumeUrl !== undefined) appData.resumeUrl = data.resumeUrl;
    if (data.resumeFileName !== undefined) appData.resumeFileName = data.resumeFileName;
    if (data.resumeData !== undefined) appData.resumeData = data.resumeData;
    if (data.resumeMimeType !== undefined) appData.resumeMimeType = data.resumeMimeType;
    if (data.coverLetter !== undefined) appData.coverLetter = data.coverLetter;
    if (data.experience !== undefined) appData.experience = data.experience;
    if (data.noticePeriod !== undefined) appData.noticePeriod = data.noticePeriod;
    if (data.degree !== undefined) appData.degree = data.degree;
    if (data.batch !== undefined) appData.batch = data.batch;

    return prisma.application.create({
      data: appData,
      include: {
        job: { select: { title: true, company: true, location: true } }
      }
    });
  }

  async updateStatus(id: string, status: string) {
    return prisma.application.update({
      where: { id },
      data: { status },
    });
  }

  async count(where?: object) {
    return prisma.application.count({
      ...(where ? { where } : {})
    });
  }
}

export const applicationRepository = new ApplicationRepository();
