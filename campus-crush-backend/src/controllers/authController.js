const prisma = require("../config/database");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { z } = require("zod");
const crypto = require("crypto");
const sendEmail = require("../utils/sendEmail")
const fs = require("fs/promises");
const path = require("path");

// Registration validation
const registerSchema = z.object({
    name: z.string().trim().min(2).max(100),

    email: z.string().trim().email().transform(v => v.toLowerCase()),

    password: z.string().min(8).max(72),

    dateOfBirth: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),

    collegeId: z.coerce.number().int().positive()
});


// Calculate age from date of birth
function calculateAge(dateString) {
    const [year, month, day] = dateString.split("-").map(Number);

    const dob = new Date(Date.UTC(year, month - 1, day));

    if (
        dob.getUTCFullYear() !== year ||
        dob.getUTCMonth() !== month - 1 ||
        dob.getUTCDate() !== day
    ) {
        return -1;
    }

    const today = new Date();

    let age = today.getFullYear() - year;

    const birthdayNotReached =
        today.getMonth() + 1 < month ||
        (today.getMonth() + 1 === month && today.getDate() < day);

    if (birthdayNotReached) age--;

    return age;
}

// REGISTER
// REGISTER WITH COLLEGE ID CARD

// REGISTER WITH COLLEGE ID CARD
exports.register = async (req, res) => {
    let savedFilePath = null;

    try {
        // 1. Validate registration fields
        const result = registerSchema.safeParse(req.body);

        if (!result.success) {
            return res.status(400).json({
                success: false,
                message: "Invalid registration details.",
                errors: result.error.issues
            });
        }

        const {
            name,
            email,
            password,
            dateOfBirth,
            collegeId
        } = result.data;

        // 2. Validate age
        const age = calculateAge(dateOfBirth);

        if (age === -1 || age < 18) {
            return res.status(403).json({
                success: false,
                message: "Campus Life is available only to people aged 18 or older."
            });
        }

        // 3. Require college ID card
        if (!req.file || !req.file.buffer) {
            return res.status(400).json({
                success: false,
                message: "Please upload your college ID card."
            });
        }

        const buffer = req.file.buffer;

        // 4. Validate actual file signature
        let extension = null;

        if (
            buffer.length >= 3 &&
            buffer[0] === 0xFF &&
            buffer[1] === 0xD8 &&
            buffer[2] === 0xFF
        ) {
            extension = ".jpg";
        } else if (
            buffer.length >= 8 &&
            buffer.subarray(0, 8).equals(
                Buffer.from([
                    0x89, 0x50, 0x4E, 0x47,
                    0x0D, 0x0A, 0x1A, 0x0A
                ])
            )
        ) {
            extension = ".png";
        } else if (
            buffer.length >= 5 &&
            buffer.subarray(0, 5).toString() === "%PDF-"
        ) {
            extension = ".pdf";
        }

        if (!extension) {
            return res.status(400).json({
                success: false,
                message: "Invalid file content. Upload a valid JPG, PNG or PDF."
            });
        }

        // 5. Check existing account
        const existingUser = await prisma.user.findUnique({
            where: { email }
        });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "An account with this email already exists."
            });
        }

        // 6. Verify selected college
        const college = await prisma.college.findUnique({
            where: { id: collegeId }
        });

        if (!college) {
            return res.status(400).json({
                success: false,
                message: "Selected college does not exist."
            });
        }

        // 7. Save ID card outside public uploads directory
        const storageDirectory = path.resolve(
            __dirname,
            "../../private_uploads/college-ids"
        );

        await fs.mkdir(storageDirectory, {
            recursive: true
        });

        const storageKey = `${crypto.randomUUID()}${extension}`;

        savedFilePath = path.join(
            storageDirectory,
            storageKey
        );

        await fs.writeFile(savedFilePath, buffer, {
            flag: "wx",
            mode: 0o600
        });

        // 8. Prepare password and account email OTP
        const hashedPassword = await bcrypt.hash(password, 12);

        const otp = crypto.randomInt(100000, 1000000).toString();
        const otpHash = await bcrypt.hash(otp, 12);

        const expiry = new Date(
            Date.now() + 5 * 60 * 1000
        );

        // 9. Create user and college verification atomically
        const user = await prisma.$transaction(async tx => {
            const newUser = await tx.user.create({
                data: {
                    name,
                    email,
                    password: hashedPassword,
                    dateOfBirth: new Date(
                        `${dateOfBirth}T00:00:00.000Z`
                    ),
                    isAgeVerified: false,
                    collegeId,

                    emailVerificationOtpHash: otpHash,
                    emailVerificationOtpExpiry: expiry
                }
            });

            await tx.collegeVerification.create({
                data: {
                    userId: newUser.id,
                    collegeId,
                    idCardStorageKey: storageKey,
                    idCardUploadAt: new Date(),
                    status: "PENDING"
                }
            });

            return newUser;
        });

        // 10. Send account email OTP
        try {
            await sendEmail({
                to: email,
                subject: "Campus Life - Verify Your Email",

                text: `Your verification OTP is ${otp}. It expires in 5 minutes.`,

                html: `
                    <h2>Welcome to Campus Life</h2>
                    <p>Your email verification code is:</p>
                    <h1>${otp}</h1>
                    <p>This code expires in 5 minutes.</p>
                `
            });
        } catch (emailError) {
            console.error(
                "Registration OTP email error:",
                emailError
            );

            await prisma.user.update({
                where: { id: user.id },
                data: {
                    emailVerificationOtpHash: null,
                    emailVerificationOtpExpiry: null
                }
            });

            return res.status(503).json({
                success: false,
                message: "Account created, but verification email could not be sent. Please request a new OTP."
            });
        }

        // 11. Successful registration
        return res.status(201).json({
            success: true,

            message: "Registration successful. Please verify your email using the OTP sent to your inbox.",

            requiresEmailVerification: true,

            collegeVerificationStatus: "PENDING",

            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                collegeId: user.collegeId
            }
        });

    } catch (error) {
        console.error("Registration error:", error);

        // Clean up uploaded file if registration fails
        if (savedFilePath) {
            try {
                await fs.unlink(savedFilePath);
            } catch (cleanupError) {
                console.error(
                    "File cleanup error:",
                    cleanupError
                );
            }
        }

        if (error.code === "P2002") {
            return res.status(409).json({
                success: false,
                message: "An account with this email already exists."
            });
        }

        return res.status(500).json({
            success: false,
            message: "Registration failed."
        });
    }
};


// LOGIN
exports.login = async (req, res) => {
    try {
        const email = req.body.email?.trim().toLowerCase();
        const password = req.body.password;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required."
            });
        }

        // Find user
        const user = await prisma.user.findUnique({
            where: { email }
        });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            });
        }

        // Compare password
        const passwordMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            });
        }

        // Generate JWT
        const token = jwt.sign(
            { id: user.id },
            process.env.JWT_SECRET,
            { expiresIn: "365d" }
        );

        return res.status(200).json({
            success: true,
            message: "Login successful.",
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                ageVerificationRequired: !user.isAgeVerified
            }
        });

    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            success: false,
            message: "Login failed."
        });
    }
};

// REQUEST EMAIL VERIFICATION OTP
exports.requestEmailVerification = async (req, res) => {
    try {
        const email = req.body.email?.trim().toLowerCase();

        if (!email || !z.string().email().safeParse(email).success) {
            return res.status(400).json({
                success: false,
                message: "A valid email address is required."
            });
        }

        const user = await prisma.user.findUnique({
            where: { email }
        });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Account not found."
            });
        }

        if (user.emailVerified) {
            return res.status(400).json({
                success: false,
                message: "Email is already verified."
            });
        }

        const otp = crypto.randomInt(100000, 1000000).toString();

        const otpHash = await bcrypt.hash(otp, 12);

        const expiry = new Date(Date.now() + 5 * 60 * 1000);

        await prisma.user.update({
            where: { id: user.id },
            data: {
                emailVerificationOtpHash: otpHash,
                emailVerificationOtpExpiry: expiry
            }
        });

        try {
            await sendEmail({
                to: email,
                subject: "Campus Crush - Email Verification",
                text: `Your verification OTP is ${otp}. It expires in 5 minutes.`,
                html: `
                    <h2>Campus Crush Email Verification</h2>
                    <p>Your verification code is:</p>
                    <h1>${otp}</h1>
                    <p>This code expires in 5 minutes.</p>
                    <p>If you did not request this code, ignore this email.</p>
                `
            });
        } catch (emailError) {
            await prisma.user.update({
                where: { id: user.id },
                data: {
                    emailVerificationOtpHash: null,
                    emailVerificationOtpExpiry: null
                }
            });

            throw emailError;
        }

        return res.status(200).json({
            success: true,
            message: "Verification OTP sent to your email."
        });

    } catch (error) {
        console.error("Email verification request error:", error);

        return res.status(500).json({
            success: false,
            message: "Could not send verification email."
        });
    }
};

// CONFIRM EMAIL VERIFICATION OTP
exports.confirmEmailVerification = async (req, res) => {
    try {
        const email = req.body.email?.trim().toLowerCase();
        const otp = req.body.otp;

        if (
            !email ||
            !z.string().email().safeParse(email).success ||
            typeof otp !== "string" ||
            !/^\d{6}$/.test(otp)
        ) {
            return res.status(400).json({
                success: false,
                message: "Valid email and six-digit OTP are required."
            });
        }

        const user = await prisma.user.findUnique({
            where: { email }
        });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Account not found."
            });
        }

        if (user.emailVerified) {
            return res.status(400).json({
                success: false,
                message: "Email is already verified."
            });
        }

        if (
            !user.emailVerificationOtpHash ||
            !user.emailVerificationOtpExpiry ||
            user.emailVerificationOtpExpiry < new Date()
        ) {
            return res.status(400).json({
                success: false,
                message: "OTP is invalid or expired. Request a new OTP."
            });
        }

        const isValid = await bcrypt.compare(
            otp,
            user.emailVerificationOtpHash
        );

        if (!isValid) {
            return res.status(400).json({
                success: false,
                message: "Incorrect OTP."
            });
        }

        await prisma.user.update({
            where: { id: user.id },
            data: {
                emailVerified: true,
                emailVerificationOtpHash: null,
                emailVerificationOtpExpiry: null
            }
        });

        return res.status(200).json({
            success: true,
            message: "Email verified successfully."
        });

    } catch (error) {
        console.error("Email verification error:", error);

        return res.status(500).json({
            success: false,
            message: "Could not verify email."
        });
    }
};

// REQUEST PASSWORD RESET
exports.forgotPassword = async (req, res) => {
  try {
    const email = String(req.body.email || "")
      .trim()
      .toLowerCase();

    const user = await prisma.user.findUnique({
      where: { email }
    });

    // Use the same response whether the account exists or not.
    if (!user) {
      return res.status(200).json({
        success: true,
        message: "If the account exists, a reset token will be sent."
      });
    }

    const resetToken = crypto.randomBytes(32).toString("hex");

    const tokenHash = crypto
      .createHash("sha256")
      .update(resetToken)
      .digest("hex");

    const expiry = new Date(Date.now() + 15 * 60 * 1000);

    await prisma.user.update({
      where: { id: user.id },
      data: {
        passwordResetTokenHash: tokenHash,
        passwordResetTokenExpiry: expiry
      }
    });

    await sendEmail({
      to: user.email,
      subject: "Campus Crush - Password Reset",
      text: `Your password reset token is: ${resetToken}. It expires in 15 minutes.`,
      html: `
        <h2>Password Reset</h2>
        <p>Use the following token to reset your password:</p>
        <h3>${resetToken}</h3>
        <p>This token expires in 15 minutes.</p>
        <p>If you did not request this, ignore this email.</p>
      `
    });

    return res.status(200).json({
      success: true,
      message: "If the account exists, a reset token will be sent."
    });

  } catch (error) {
    console.error("Forgot password error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to process password reset request."
    });
  }
};


// RESET PASSWORD
exports.resetPassword = async (req, res) => {
  try {
    const { token, newPassword } = req.body;

    if (
      typeof token !== "string" ||
      typeof newPassword !== "string" ||
      newPassword.length < 8 ||
      newPassword.length > 72
    ) {
      return res.status(400).json({
        success: false,
        message: "A valid token and password of 8–72 characters are required."
      });
    }

    const tokenHash = crypto
      .createHash("sha256")
      .update(token)
      .digest("hex");

    const user = await prisma.user.findFirst({
      where: {
        passwordResetTokenHash: tokenHash,
        passwordResetTokenExpiry: {
          gt: new Date()
        }
      }
    });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired reset token."
      });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 12);

    // Conditional update prevents reuse of an already-consumed token.
    const result = await prisma.user.updateMany({
      where: {
        id: user.id,
        passwordResetTokenHash: tokenHash,
        passwordResetTokenExpiry: {
          gt: new Date()
        }
      },
      data: {
        password: hashedPassword,
        passwordResetTokenHash: null,
        passwordResetTokenExpiry: null
      }
    });

    if (result.count !== 1) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired reset token."
      });
    }

    return res.status(200).json({
      success: true,
      message: "Password reset successfully."
    });

  } catch (error) {
    console.error("Reset password error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to reset password."
    });
  }
};
