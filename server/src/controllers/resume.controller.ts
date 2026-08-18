import type { Request, Response } from 'express';
import prisma from '../utils/prisma.js';

// POST /api/user/resume
export const uploadResume = async (req: Request, res: Response): Promise<void> => {
  try {
    console.log('Processing resume upload request...');
    const userId = (req as any).user?.id;
    if (!userId) {
      res.status(401).json({ message: 'Unauthorized' });
      return;
    }

    if (!req.file) {
      res.status(400).json({ message: 'No file uploaded or invalid file format' });
      return;
    }

    // Save the file binary data and mime type to the user's CandidateProfile
    const profile = await prisma.candidateProfile.upsert({
      where: { userId },
      update: {
        resumeData: req.file.buffer,
        resumeMimeType: req.file.mimetype,
        resumeFileName: req.file.originalname,
      },
      create: {
        userId,
        resumeData: req.file.buffer,
        resumeMimeType: req.file.mimetype,
        resumeFileName: req.file.originalname,
      },
    });

    res.status(200).json({
      message: 'Resume uploaded successfully',
      resumeFileName: req.file.originalname,
    });
  } catch (error) {
    console.error('Error uploading resume:', error);
    res.status(500).json({ message: 'Server error during upload' });
  }
};

// GET /api/applications/:id/resume
export const downloadApplicationResume = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const application = await prisma.application.findUnique({
      where: { id },
      select: {
        resumeData: true,
        resumeMimeType: true,
        resumeFileName: true,
      },
    });

    if (!application || !application.resumeData) {
      res.status(404).json({ message: 'Resume not found for this application' });
      return;
    }

    // Set headers to prompt download or view inline
    res.setHeader('Content-Type', application.resumeMimeType || 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${application.resumeFileName || 'resume.pdf'}"`);
    
    // Send the binary data
    res.send(application.resumeData);
  } catch (error) {
    console.error('Error downloading resume:', error);
    res.status(500).json({ message: 'Server error during download' });
  }
};
