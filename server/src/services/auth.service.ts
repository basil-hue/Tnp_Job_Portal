import { userRepository } from '../repositories/user.repository.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export interface RegisterCandidateInput {
  email: string;
  password: string;
  name: string;
}

export interface LoginInput {
  email: string;
  password: string;
  role?: string;
}

export class AuthService {
  async registerCandidate(data: RegisterCandidateInput) {
    const existingUser = await userRepository.findByEmail(data.email);
    if (existingUser) {
      throw new Error('User already exists');
    }
    const hashedPassword = await bcrypt.hash(data.password, 10);
    const user = await userRepository.createCandidate({
      email: data.email,
      password: hashedPassword,
      name: data.name,
    });
    return { 
      id: user.id, 
      email: user.email, 
      name: user.name, 
      role: user.role,
      profile: user.candidateProfile 
    };
  }

  async login(data: LoginInput, expectedRole: 'ADMIN' | 'CANDIDATE') {
    const user = await userRepository.findByEmail(data.email);
    if (!user) {
      throw new Error('Invalid credentials');
    }
    
    // Portal Role Guard
    if (user.role !== expectedRole) {
      throw new Error(`Forbidden: Access denied for ${expectedRole === 'ADMIN' ? 'Admin' : 'Candidate'} portal`);
    }

    const isMatch = await bcrypt.compare(data.password, user.password);
    if (!isMatch) {
      throw new Error('Invalid credentials');
    }
    
    const token = jwt.sign(
      { id: user.id, role: user.role, email: user.email }, 
      process.env.JWT_SECRET || 'supersecretkey', 
      { expiresIn: '1d' }
    );

    return { 
      token, 
      user: { 
        id: user.id, 
        email: user.email, 
        name: user.name, 
        role: user.role,
        profile: user.candidateProfile 
      } 
    };
  }

  async getMe(id: string) {
    const user = await userRepository.findById(id);
    if (!user) throw new Error('User not found');
    return { 
      id: user.id, 
      email: user.email, 
      name: user.name, 
      role: user.role,
      profile: user.candidateProfile 
    };
  }
}

export const authService = new AuthService();
