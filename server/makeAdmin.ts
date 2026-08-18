import prisma from './src/utils/prisma.js';

async function main() {
  const users = await prisma.user.updateMany({
    data: { role: 'ADMIN' },
  });
  console.log(`Updated ${users.count} users to ADMIN role.`);
}

main()
  .catch(e => console.error(e))
  .finally(async () => await prisma.$disconnect());
