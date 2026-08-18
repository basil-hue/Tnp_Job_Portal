import prisma from './src/utils/prisma.js';

async function check() {
  const apps = await prisma.application.findMany({ select: { id: true, resumeData: true, resumeFileName: true, user: { select: { name: true } } } });
  console.log(apps.map(a => ({ name: a.user.name, file: a.resumeFileName, hasData: !!a.resumeData })));
}
check();
