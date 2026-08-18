import fs from 'fs';
import path from 'path';
import prisma from './src/utils/prisma.js';

async function testUpload() {
  try {
    const user = await prisma.user.findFirst({ where: { role: 'CANDIDATE' } });
    if (!user) {
      console.log('No user found');
      return;
    }
    
    const userId = user.id;
    console.log('Attempting upsert for userId:', userId);
    
    const fileBuffer = fs.readFileSync(path.join(process.cwd(), 'test-resume.pdf'));
    
    const profile = await prisma.candidateProfile.upsert({
      where: { userId },
      update: {
        resumeData: fileBuffer,
        resumeMimeType: 'application/pdf',
        resumeFileName: 'test-resume.pdf',
      },
      create: {
        userId,
        resumeData: fileBuffer,
        resumeMimeType: 'application/pdf',
        resumeFileName: 'test-resume.pdf',
      },
    });
    
    console.log('Upsert successful', profile.id);
  } catch (error) {
    console.error('Test error:', error);
  }
}

testUpload();
