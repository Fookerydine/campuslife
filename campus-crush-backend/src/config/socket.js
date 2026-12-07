const socketAuth = require("../sockets/socketAuth");
const prisma = require("./database");

let io;

function initializeSocket(server) {
    const { Server } = require("socket.io");

    io = new Server(server, {
    cors: {
    origin: [
        "https://campuslife.in",
        "https://www.campuslife.in",
        "https://campuslife-campus-crush-frontend.vercel.app"
    ],
    methods: ["GET", "POST"],
    credentials: true
}
});
    io.use(socketAuth);

    io.on("connection", (socket) => {
        const userId = socket.user.id;

        socket.join(`user:${userId}`);

        socket.on("message_delivered", async (data) => {
    try {
        const messageId = BigInt(data?.messageId);

        const message = await prisma.message.findUnique({
            where: { id: messageId },
            select: {
                id: true,
                senderId: true,
                receiverId: true,
                deliveredAt: true
            }
        });

        // Only the actual recipient can acknowledge delivery.
        if (!message || message.receiverId !== userId) {
            return;
        }

        if (!message.deliveredAt) {
            const deliveredAt = new Date();

            await prisma.message.update({
                where: { id: message.id },
                data: { deliveredAt }
            });

            io.to(`user:${message.senderId}`).emit("message_status", {
                messageId: message.id.toString(),
                status: "DELIVERED",
                deliveredAt
            });
        }
    } catch (error) {
        console.error("Delivery receipt error:", error.message);
    }
});

socket.on("message_read", async (data) => {
    try {
        const messageId = BigInt(data?.messageId);

        const message = await prisma.message.findUnique({
            where: { id: messageId },
            select: {
                id: true,
                senderId: true,
                receiverId: true,
                readAt: true
            }
        });

        // Only the recipient can mark the message as read.
        if (!message || message.receiverId !== userId) {
            return;
        }

        if (!message.readAt) {
            const readAt = new Date();

            await prisma.message.update({
                where: { id: message.id },
                data: { readAt }
            });
            io.to(`user:${userId}`).emit("chat_unread_refresh");

            io.to(`user:${message.senderId}`).emit("message_status", {
                messageId: message.id.toString(),
                status: "READ",
                readAt
            });
        }
    } catch (error) {
        console.error("Read receipt error:", error.message);
    }
});

        console.log(`User ${userId} connected to Socket.IO`);

        socket.on("disconnect", () => {
            console.log(`User ${userId} disconnected`);
        });
    });

    return io;
}

function getIO() {
    if (!io) {
        throw new Error("Socket.IO has not been initialized.");
    }

    return io;
}

module.exports = {
    initializeSocket,
    getIO
};
