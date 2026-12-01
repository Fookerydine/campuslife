const jwt = require("jsonwebtoken");
const prisma = require("../config/database");

const socketAuth = async (socket, next) => {
    try {
        if (!process.env.JWT_SECRET) {
            return next(new Error("Authentication service unavailable"));
        }

        const token = socket.handshake.auth?.token;

        if (!token) {
            return next(new Error("Authentication token required"));
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET, {
            algorithms: ["HS256"]
        });

        const userId = Number(decoded.id || decoded.userId);

        if (!Number.isSafeInteger(userId) || userId <= 0) {
            return next(new Error("Invalid user ID"));
        }

        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: {
                id: true,
                isSuspended: true
            }
        });

        if (!user) {
            return next(new Error("User account not found"));
        }

        if (user.isSuspended) {
            return next(new Error("Your account has been suspended"));
        }

        socket.user = {
            id: user.id
        };

        next();

    } catch (error) {
        return next(new Error("Invalid or expired authentication token"));
    }
};

module.exports = socketAuth;