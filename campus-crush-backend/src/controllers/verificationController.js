const prisma = require("../config/database");

const getVerificationStatus = async (req, res) => {
    try {
        const user = await prisma.user.findUnique({
            where: {
                id: req.user.id
            },
            select: {
                isAgeVerified: true,
                ageVerifiedAt: true,
                isCollegeVerified: true
            }
        });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            verification: {
                ageVerified: user.isAgeVerified,
                ageVerifiedAt: user.ageVerifiedAt,
                collegeVerified: user.isCollegeVerified
            }
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Could not retrieve verification status"
        });
    }
};

module.exports = {
    getVerificationStatus
};