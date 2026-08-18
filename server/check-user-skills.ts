import prisma from './src/utils/prisma.js';

async function check() {
  const users = await prisma.user.findMany({
    include: { candidateProfile: true }
  });
  console.log("Users:", users.map(u => ({
    name: u.name,
    skills: u.candidateProfile?.skills
  })));
}

check().catch(console.error).finally(() => prisma.$disconnect());
