const prisma = require("../config/database");

// GET ALL NOTIFICATIONS
exports.getNotifications = async (req, res) => {
    try {
        const userId = Number(req.user.id);

        const notifications = await prisma.notification.findMany({
            where: {
                 userId,
                 type: {not: "MESSAGE"} 
                },
            orderBy: { createdAt: "desc" }
        });

        const actorIds = [
            ...new Set(
                notifications
                    .map(item => item.actorId)
                    .filter(Boolean)
            )
        ];

        const actors = actorIds.length
            ? await prisma.user.findMany({
                where: { id: { in: actorIds } },
                select: {
                    id: true,
                    name: true,
                    profile: {
                        select: { profileImage: true }
                    }
                }
            })
            : [];

        const actorMap = new Map(
            actors.map(actor => [actor.id, actor])
        );

        const formattedNotifications = notifications.map(item => ({
    ...item,
    conversationId: item.conversationId?.toString() ?? null,
    actor: item.actorId
        ? actorMap.get(item.actorId) || null
        : null
}));

        return res.status(200).json({
            success: true,
            notifications: formattedNotifications
        });

    } catch (error) {
        console.error("Get notifications error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to load notifications."
        });
    }
};


// GET UNREAD NOTIFICATION COUNT
exports.getUnreadCount = async (req, res) => {
    try {
        const userId = Number(req.user.id);

        const unreadCount = await prisma.notification.count({
            where: {
                userId,
                isRead: false,
                type: { not: "MESSAGE"}
            }
        });

        return res.status(200).json({
            success: true,
            unreadCount
        });

    } catch (error) {
        console.error("Unread count error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to get unread count."
        });
    }
};


// MARK ONE NOTIFICATION AS READ
exports.markAsRead = async (req, res) => {
    try {
        const userId = Number(req.user.id);
        const notificationId = Number(req.params.id);

        if (!Number.isInteger(notificationId) || notificationId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid notification ID."
            });
        }

        const notification = await prisma.notification.findFirst({
            where: {
                id: notificationId,
                userId
            }
        });

        if (!notification) {
            return res.status(404).json({
                success: false,
                message: "Notification not found."
            });
        }

        await prisma.notification.update({
            where: { id: notificationId },
            data: { isRead: true }
        });

        return res.status(200).json({
            success: true,
            message: "Notification marked as read."
        });

    } catch (error) {
        console.error("Mark notification read error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to update notification."
        });
    }
};


// MARK ALL NOTIFICATIONS AS READ
exports.markAllAsRead = async (req, res) => {
    try {
        const userId = Number(req.user.id);

        await prisma.notification.updateMany({
            where: {
                userId,
                isRead: false
            },
            data: { isRead: true }
        });

        return res.status(200).json({
            success: true,
            message: "All notifications marked as read."
        });

    } catch (error) {
        console.error("Mark all notifications read error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to update notifications."
        });
    }
};


// DELETE ONE NOTIFICATION
exports.deleteNotification = async (req, res) => {
    try {
        const userId = Number(req.user.id);
        const notificationId = Number(req.params.id);

        if (!Number.isInteger(notificationId) || notificationId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid notification ID."
            });
        }

        const result = await prisma.notification.deleteMany({
            where: {
                id: notificationId,
                userId
            }
        });

        if (result.count === 0) {
            return res.status(404).json({
                success: false,
                message: "Notification not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Notification deleted successfully."
        });

    } catch (error) {
        console.error("Delete notification error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to delete notification."
        });
    }
};