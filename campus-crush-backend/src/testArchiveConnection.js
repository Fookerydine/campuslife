const prisma = require("./config/database");
const chatArchivePrisma = require("./config/chatArchiveDatabase");

async function testConnections() {
    try {
        await prisma.$connect();
        console.log("Database A connected successfully.");

        await chatArchivePrisma.$connect();
        console.log("Database B connected successfully.");
    } catch (error) {
        console.error("Database connection failed:", error.message);
    } finally {
        await prisma.$disconnect();
        await chatArchivePrisma.$disconnect();
    }
}

testConnections();