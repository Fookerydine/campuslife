const { PrismaClient } = require("@prisma/client");

async function main() {
  const prisma = new PrismaClient();

  try {
    const rows = await prisma.$queryRaw`
      SELECT migration_name, checksum, finished_at
      FROM _prisma_migrations
      ORDER BY started_at
    `;
    console.log(rows);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch(console.error);
