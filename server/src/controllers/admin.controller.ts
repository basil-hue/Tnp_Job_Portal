import type { Response  } from 'express';
import type { AuthRequest } from '../middlewares/auth.middleware.js';
import { adminService } from '../services/admin.service.js';

export const getAdminStats = async (req: AuthRequest, res: Response) => {
  try {
    const data = await adminService.getDashboardStats();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const getAllApplications = async (req: AuthRequest, res: Response) => {
  try {
    const applications = await adminService.getAllApplications();
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching applications' });
  }
};

export const updateApplicationStatus = async (req: AuthRequest, res: Response) => {
  try {
    const id = req.params.id as string;
    const { status } = req.body;
    const application = await adminService.updateApplicationStatus(id, status);
    res.json(application);
  } catch (error) {
    res.status(500).json({ message: 'Error updating status' });
  }
};
