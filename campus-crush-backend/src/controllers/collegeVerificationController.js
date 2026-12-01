const prisma = require("../config/database");
const bcrypt = require("bcrypt");
const crypto = require("crypto");

const {
    sendVerificationEmail
} = require("../services/emailService");


// GET COLLEGE VERIFICATION STATUS

const getCollegeVerificationStatus = async (req, res) => {
    try {
        const userId = req.user.userId;

        const verification = await prisma.collegeVerification.findFirst({
            where: {
                userId
            },
            include: {
                college: {
                    select: {
                        id: true,
                        name: true
                    }
                }
            },
            orderBy: {
                requestedAt: "desc"
            }
        });

        if (!verification) {
            return res.status(200).json({
                success: true,
                verification: null,
                message: "No college verification request found."
            });
        }

        return res.status(200).json({
            success: true,
            verification: {
                status: verification.status,
                collegeEmail: verification.collegeEmail,
                college: verification.college
            }
        });

    } catch (error) {
        console.error("College verification status error:", error);

        return res.status(500).json({
            success: false,
            message: "Could not fetch college verification status."
        });
    }
};

// REQUEST COLLEGE EMAIL OTP
const requestCollegeVerification = async (req, res) => {
    try {
        const { collegeId, collegeEmail } = req.body;
        const userId = req.user.userId;

        if (!collegeId || !collegeEmail) {
            return res.status(400).json({
                success: false,
                message: "College ID and college email are required"
            });
        }

        const college = await prisma.college.findUnique({
            where: {
                id: Number(collegeId)
            }
        });

        if (!college) {
            return res.status(404).json({
                success: false,
                message: "College not found"
            });
        }

        const email = String(collegeEmail).trim().toLowerCase();

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return res.status(400).json({
                success: false,
                message: "Enter a valid email address"
            });
        }

        const otp = crypto.randomInt(100000, 1000000).toString();

        const otpHash = await bcrypt.hash(otp, 10);

        const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

        const existingRequest =
            await prisma.collegeVerification.findFirst({
                where: {
                    userId,
                    collegeId: Number(collegeId),
                    status: {
                        in: ["PENDING", "EMAIL_VERIFIED"]
                    }
                }
            });

        if (existingRequest?.status === "EMAIL_VERIFIED") {
            return res.status(409).json({
                success: false,
                message: "Email is already verified and awaiting review"
            });
        }

        if (existingRequest) {
            await prisma.collegeVerification.update({
                where: {
                    id: existingRequest.id
                },
                data: {
                    collegeEmail: email,
                    otpHash,
                    otpExpiresAt: expiresAt,
                    requestedAt: new Date()
                }
            });
        } else {
            await prisma.collegeVerification.create({
                data: {
                    userId,
                    collegeId: Number(collegeId),
                    collegeEmail: email,
                    otpHash,
                    otpExpiresAt: expiresAt,
                    status: "PENDING"
                }
            });
        }

        await sendVerificationEmail(email, otp);

        return res.status(200).json({
            success: true,
            message: "Verification OTP sent successfully"
        });

    } catch (error) {
        console.error("College OTP request error:", error);

        return res.status(500).json({
            success: false,
            message: "Could not send verification OTP"
        });
    }
};


// VERIFY COLLEGE EMAIL OTP
const verifyCollegeEmail = async (req, res) => {
    try {
        const { collegeEmail, otp } = req.body;
        const userId = req.user.userId;

        if (!collegeEmail || !otp) {
            return res.status(400).json({
                success: false,
                message: "College email and OTP are required"
            });
        }

        const email = String(collegeEmail).trim().toLowerCase();

        if (!/^\d{6}$/.test(String(otp))) {
            return res.status(400).json({
                success: false,
                message: "Invalid OTP format"
            });
        }

        const verification =
            await prisma.collegeVerification.findFirst({
                where: {
                    userId,
                    collegeEmail: email,
                    status: "PENDING"
                }
            });

        if (!verification || !verification.otpHash) {
            return res.status(404).json({
                success: false,
                message: "Verification request not found"
            });
        }

        if (
            !verification.otpExpiresAt ||
            verification.otpExpiresAt < new Date()
        ) {
            return res.status(400).json({
                success: false,
                message: "OTP has expired. Request a new OTP."
            });
        }

        const isValid = await bcrypt.compare(
            String(otp),
            verification.otpHash
        );

        if (!isValid) {
            return res.status(400).json({
                success: false,
                message: "Incorrect OTP"
            });
        }

        await prisma.collegeVerification.update({
            where: {
                id: verification.id
            },
            data: {
                status: "EMAIL_VERIFIED",
                verifiedAt: new Date(),
                otpHash: null,
                otpExpiresAt: null
            }
        });

        return res.status(200).json({
            success: true,
            message: "College email verified. Awaiting admin review."
        });

    } catch (error) {
        console.error("College OTP verification error:", error);

        return res.status(500).json({
            success: false,
            message: "Could not verify college email"
        });
    }
};


module.exports = {
    requestCollegeVerification,
    verifyCollegeEmail,
    getCollegeVerificationStatus
};