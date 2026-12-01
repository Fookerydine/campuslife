const { PrismaClient } = require("../generated/chat-archive");

const chatArchivePrisma = new PrismaClient();

module.exports = chatArchivePrisma;