import prisma from './src/utils/prisma.js';

async function check() {
  const users = await prisma.user.findMany();
  console.log('USERS IN DB:', users);
}

check().finally(() => prisma.$disconnect());
