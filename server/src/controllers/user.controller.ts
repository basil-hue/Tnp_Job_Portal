import type { Response } from 'express';
import type { AuthRequest } from '../middlewares/auth.middleware.js';
import { userService } from '../services/user.service.js';

export const getUserDashboard = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ message: 'Unauthorized' });
      return;
    }
    const userId = req.user.id;
    const data = await userService.getDashboardData(userId);
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const updateUserProfile = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ message: 'Unauthorized' });
      return;
    }
    const userId = req.user.id;
    const updatedUser = await userService.updateProfile(userId, req.body);
    res.json({ message: 'Profile updated successfully', user: updatedUser });
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Server error' });
  }
};

export const applyForJobController = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ message: 'Unauthorized' });
      return;
    }
    const userId = req.user.id;
    const application = await userService.applyForJob(userId, req.body);
    res.status(201).json({ message: 'Application submitted successfully', application });
  } catch (error: any) {
    res.status(400).json({ message: error.message || 'Failed to submit application' });
  }
};
