import type { Request, Response } from 'express';
import { jobService } from '../services/job.service.js';

export const createJob = async (req: Request, res: Response) => {
  try {
    const job = await jobService.createJob(req.body);
    res.status(201).json(job);
  } catch (error) {
    res.status(500).json({ message: 'Error creating job', error });
  }
};

export const updateJob = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const job = await jobService.updateJob(id, req.body);
    res.status(200).json(job);
  } catch (error) {
    res.status(500).json({ message: 'Error updating job', error });
  }
};

export const deleteJob = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    await jobService.deleteJob(id);
    res.status(200).json({ message: 'Job deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting job', error });
  }
};

export const getJobs = async (req: Request, res: Response) => {
  try {
    const { search, category, employmentType, experience, sortBy, page, limit } = req.query;

    const result = await jobService.getPaginatedJobs({
      search: search ? String(search) : undefined,
      category: category ? String(category) : undefined,
      employmentType: employmentType ? String(employmentType) : undefined,
      experience: experience ? String(experience) : undefined,
      sortBy: sortBy ? (String(sortBy) as any) : undefined,
      page: page ? Number(page) : undefined,
      limit: limit ? Number(limit) : undefined
    });

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching jobs', error });
  }
};
