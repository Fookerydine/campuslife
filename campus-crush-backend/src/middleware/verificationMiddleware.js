const prisma = require("../config/database");

// Check independent age verification
const requireVerifiedAdult = async (req, res, next) => {
try {
if (!req.user || !req.user.id) {
return res.status(401).json({
success: false,
message: "Authentication required"
});
}

    const user = await prisma.user.findUnique({
        where: {
            id: req.user.id
        },
        select: {
            id: true,
            isAgeVerified: true,
            ageVerifiedAt: true
        }
    });

    if (!user) {
        return res.status(404).json({
            success: false,
            message: "User not found"
        });
    }

    if (!user.isAgeVerified || !user.ageVerifiedAt) {
        return res.status(403).json({
            success: false,
            message: "Independent age verification required"
        });
    }

    next();

} catch (error) {
    console.error("Age verification error:", error);

    return res.status(500).json({
        success: false,
        message: "Verification check failed"
    });
}

};

// Check college affiliation verification
const requireVerifiedCollege = async (req, res, next) => {
try {
if (!req.user || !req.user.id) {
return res.status(401).json({
success: false,
message: "Authentication required"
});
}

    const user = await prisma.user.findUnique({
        where: {
            id: req.user.id
        },
        select: {
            isCollegeVerified: true
        }
    });

    if (!user) {
        return res.status(404).json({
            success: false,
            message: "User not found"
        });
    }

    if (!user.isCollegeVerified) {
        return res.status(403).json({
            success: false,
            message: "College verification required"
        });
    }

    next();

} catch (error) {
    console.error("College verification error:", error);

    return res.status(500).json({
        success: false,
        message: "College verification check failed"
    });
}

};

module.exports = {
requireVerifiedAdult,
requireVerifiedCollege
};