const prisma = require("../config/database");

const adminMiddleware = async (req, res, next) => {
    try {
        const userId = req.user.id;

        const user = await prisma.user.findUnique({
            where: {
                id: Number(userId)
            },
            select: {
                id: true,
                role: true
            }
        });

        if (!user || user.role !== "ADMIN") {
            return res.status(403).json({
                success: false,
                message: "Admin access required"
            });
        }

        next();

    } catch (error) {
        console.error("Admin middleware error:", error);

        return res.status(500).json({
            success: false,
            message: "Admin authorization failed"
        });
    }
};

module.exports = adminMiddleware;