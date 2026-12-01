const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  const count = await prisma.notification.count();
  console.log("Notifications table OK. Records:", count);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
