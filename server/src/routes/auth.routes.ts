import { Router } from 'express';
import { 
  registerCandidate, 
  loginCandidate, 
  loginAdmin, 
  register, 
  login, 
  getMe 
} from '../controllers/auth.controller.js';
import { verifyToken } from '../middlewares/auth.middleware.js';

const router = Router();

// Dedicated Portal Endpoints
router.post('/candidate/register', registerCandidate);
router.post('/candidate/login', loginCandidate);
router.post('/admin/login', loginAdmin);

// General / Legacy Endpoints
router.post('/register', register);
router.post('/login', login);
router.get('/me', verifyToken, getMe);

export default router;
