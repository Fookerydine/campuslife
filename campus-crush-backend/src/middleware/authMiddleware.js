const jwt = require("jsonwebtoken");
const prisma = require("../config/database");

const authMiddleware = async (req, res, next) => {
try {
// Check JWT configuration
if (!process.env.JWT_SECRET) {
console.error("JWT_SECRET is not configured.");

        return res.status(500).json({
            success: false,
            message: "Authentication service is not configured"
        });
    }

    const authHeader = req.headers.authorization;

    // Check authorization header
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            success: false,
            message: "Authentication token required"
        });
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Authentication token required"
        });
    }

    // Verify JWT
    let decoded;

    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET, {
            algorithms: ["HS256"]
        });
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token"
        });
    }

    const userId = decoded.id || decoded.userId;
    const numericUserId = Number(userId);

    // Validate user ID
    if (!Number.isSafeInteger(numericUserId) || numericUserId <= 0) {
        return res.status(401).json({
            success: false,
            message: "Invalid token: user ID is invalid"
        });
    }

    // Fetch current user status
    const user = await prisma.user.findUnique({
        where: {
            id: numericUserId
        },
        select: {
            id: true,
            isSuspended: true
        }
    });

    if (!user) {
        return res.status(401).json({
            success: false,
            message: "User account not found"
        });
    }

    // Block suspended accounts
    if (user.isSuspended) {
        return res.status(403).json({
            success: false,
            message: "Your account has been suspended."
        });
    }

    // Attach authenticated user
    req.user = {
        id: user.id,
        userId: user.id
    };

    next();

} catch (error) {
    console.error("Authentication error:", error);

    return res.status(500).json({
        success: false,
        message: "Authentication service error"
    });
}

};

module.exports = authMiddleware;