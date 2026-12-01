const prisma = require("../config/database");

exports.createNotification = async ({
    userId,
    actorId,
    type,
    message,
    postId = null,
    conversationId = null
}) => {
    try {
        if (!userId || !actorId || userId === actorId) {
            return null;
        }

        return await prisma.notification.create({
            data: {
                userId: Number(userId),
                actorId: Number(actorId),
                type,
                message,
                postId,
                conversationId
            }
        });
    } catch (error) {
        console.error("Create notification error:", error);
        return null;
    }
};