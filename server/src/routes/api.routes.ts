import { Router } from 'express';
import { verifyToken, isAdmin } from '../middlewares/auth.middleware.js';
import { getAdminStats, getAllApplications, updateApplicationStatus } from '../controllers/admin.controller.js';
import { getUserDashboard, updateUserProfile, applyForJobController } from '../controllers/user.controller.js';
import { createJob, updateJob, deleteJob, getJobs } from '../controllers/jobs.controller.js';
import { uploadResume, downloadApplicationResume } from '../controllers/resume.controller.js';
import { upload } from '../middlewares/upload.middleware.js';

const router = Router();

// User routes
router.get('/user/dashboard', verifyToken, getUserDashboard);
router.put('/user/profile', verifyToken, updateUserProfile);
router.post('/user/apply', verifyToken, applyForJobController);
router.post('/user/resume', verifyToken, upload.single('resume'), uploadResume);
router.get('/jobs', getJobs); // Public or authenticated depending on requirement, let's keep it accessible

// Admin routes
router.get('/admin/stats', verifyToken, isAdmin, getAdminStats);

// Admin Jobs
router.post('/jobs', verifyToken, isAdmin, createJob);
router.put('/jobs/:id', verifyToken, isAdmin, updateJob);
router.delete('/jobs/:id', verifyToken, isAdmin, deleteJob);

// Admin Applications
router.get('/applications', verifyToken, isAdmin, getAllApplications);
router.put('/applications/:id/status', verifyToken, isAdmin, updateApplicationStatus);
router.get('/applications/:id/resume', verifyToken, isAdmin, downloadApplicationResume);

export default router;
