import fs from 'fs';
import path from 'path';

// 1. Fix makeAdmin.ts
const makeAdminPath = path.resolve('makeAdmin.ts');
if (fs.existsSync(makeAdminPath)) {
  let content = fs.readFileSync(makeAdminPath, 'utf8');
  content = content.replace(/from\s+['"]\.\/src\/utils\/prisma['"]/g, "from './src/utils/prisma.js'");
  fs.writeFileSync(makeAdminPath, content, 'utf8');
}

// 2. Fix prisma.config.ts (if exists) or whatever has prisma.config.ts
const prismaConfigPath = path.resolve('prisma.config.ts');
if (fs.existsSync(prismaConfigPath)) {
  let content = fs.readFileSync(prismaConfigPath, 'utf8');
  content = content.replace(/url:\s*process\.env\.DATABASE_URL,/g, "url: process.env.DATABASE_URL || '',");
  fs.writeFileSync(prismaConfigPath, content, 'utf8');
}

// Helper to fix Type Imports
function fixTypeImports(fullPath: string) {
  let content = fs.readFileSync(fullPath, 'utf8');
  content = content.replace(/import\s+{\s*([^}]+)\s*}\s+from\s+['"]express['"]/g, "import type { $1 } from 'express'");
  content = content.replace(/import\s+{\s*AuthRequest\s*}\s+from\s+['"]\.\.\/middlewares\/auth\.middleware\.js['"]/g, "import type { AuthRequest } from '../middlewares/auth.middleware.js'");
  content = content.replace(/import\s+{\s*AuthRequest\s*}\s+from\s+['"]\.\.\/middlewares\/auth\.middleware['"]/g, "import type { AuthRequest } from '../middlewares/auth.middleware.js'");
  fs.writeFileSync(fullPath, content, 'utf8');
}

['admin.controller.ts', 'auth.controller.ts', 'jobs.controller.ts', 'user.controller.ts'].forEach(f => {
  const p = path.resolve('src/controllers', f);
  if (fs.existsSync(p)) fixTypeImports(p);
});

const authMiddlewarePath = path.resolve('src/middlewares/auth.middleware.ts');
if (fs.existsSync(authMiddlewarePath)) {
  fixTypeImports(authMiddlewarePath);
}

// Fix req.params in controllers (admin, jobs)
const adminCtrlPath = path.resolve('src/controllers/admin.controller.ts');
if (fs.existsSync(adminCtrlPath)) {
  let content = fs.readFileSync(adminCtrlPath, 'utf8');
  content = content.replace(/const { id } = req.params;/g, "const id = req.params.id as string;");
  fs.writeFileSync(adminCtrlPath, content, 'utf8');
}

const jobsCtrlPath = path.resolve('src/controllers/jobs.controller.ts');
if (fs.existsSync(jobsCtrlPath)) {
  let content = fs.readFileSync(jobsCtrlPath, 'utf8');
  content = content.replace(/const { id } = req.params;/g, "const id = req.params.id as string;");
  fs.writeFileSync(jobsCtrlPath, content, 'utf8');
}

// Fix Exact Optional Property Types in repositories
const appRepoPath = path.resolve('src/repositories/application.repository.ts');
if (fs.existsSync(appRepoPath)) {
  let content = fs.readFileSync(appRepoPath, 'utf8');
  content = content.replace(/prisma\.application\.findMany\({/g, "prisma.application.findMany({\n      ...(options?.where ? { where: options.where } : {}),\n      ...(options?.take ? { take: options.take } : {}),\n      ...(options?.include ? { include: options.include } : {}),");
  content = content.replace(/where: options\?.where,/g, "");
  content = content.replace(/take: options\?.take,/g, "");
  content = content.replace(/include: options\?.include,/g, "");
  fs.writeFileSync(appRepoPath, content, 'utf8');
}

const jobRepoPath = path.resolve('src/repositories/job.repository.ts');
if (fs.existsSync(jobRepoPath)) {
  let content = fs.readFileSync(jobRepoPath, 'utf8');
  content = content.replace(/prisma\.job\.findMany\({/g, "prisma.job.findMany({\n      ...(options?.take ? { take: options.take } : {}),");
  content = content.replace(/take: options\?.take,/g, "");
  fs.writeFileSync(jobRepoPath, content, 'utf8');
}

console.log('Fixed lint and ts errors');
