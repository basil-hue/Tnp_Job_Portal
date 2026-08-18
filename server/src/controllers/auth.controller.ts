import type { Request, Response } from 'express';
import { authService } from '../services/auth.service.js';
import type { AuthRequest } from '../middlewares/auth.middleware.js';

export const registerCandidate = async (req: Request, res: Response): Promise<void> => {
  try {
    const user = await authService.registerCandidate(req.body);
    res.status(201).json({ message: 'Candidate registered successfully', user });
  } catch (error: any) {
    if (error.message === 'User already exists') {
      res.status(400).json({ message: error.message });
      return;
    }
    res.status(500).json({ message: 'Server error', error });
  }
};

export const loginCandidate = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = await authService.login(req.body, 'CANDIDATE');
    res.json(data);
  } catch (error: any) {
    if (error.message.startsWith('Forbidden:')) {
      res.status(403).json({ message: error.message });
      return;
    }
    if (error.message === 'Invalid credentials') {
      res.status(400).json({ message: error.message });
      return;
    }
    res.status(500).json({ message: 'Server error', error });
  }
};

export const loginAdmin = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = await authService.login(req.body, 'ADMIN');
    res.json(data);
  } catch (error: any) {
    if (error.message.startsWith('Forbidden:')) {
      res.status(403).json({ message: error.message });
      return;
    }
    if (error.message === 'Invalid credentials') {
      res.status(400).json({ message: error.message });
      return;
    }
    res.status(500).json({ message: 'Server error', error });
  }
};

// Legacy handlers for backward compatibility
export const register = registerCandidate;
export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    // Try candidate first or fallback
    const role = req.body.role || 'CANDIDATE';
    const data = await authService.login(req.body, role);
    res.json(data);
  } catch (error: any) {
    if (error.message.startsWith('Forbidden:')) {
      res.status(403).json({ message: error.message });
      return;
    }
    if (error.message === 'Invalid credentials') {
      res.status(400).json({ message: error.message });
      return;
    }
    res.status(500).json({ message: 'Server error', error });
  }
};

export const getMe = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ message: 'Unauthorized' });
      return;
    }
    const user = await authService.getMe(req.user.id);
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};
