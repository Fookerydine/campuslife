const prisma = require("../config/database");
const { z } = require("zod");

// 1. GET ALL COLLEGES
const getAllColleges = async (req, res) => {
    try {
        const colleges = await prisma.college.findMany({
            orderBy: {
                name: "asc"
            }
        });

        res.status(200).json({
            success: true,
            count: colleges.length,
            colleges
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Could not fetch colleges"
        });
    }
};

// 2. GET COLLEGE BY ID
const getCollegeById = async (req, res) => {
    try {
        const collegeId = Number(req.params.id);

        if (!Number.isInteger(collegeId) || collegeId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid college ID"
            });
        }

        const college = await prisma.college.findUnique({
            where: {
                id: collegeId
            },
            include: {
                _count: {
                    select: {
                        users: true
                    }
                }
            }
        });

        if (!college) {
            return res.status(404).json({
                success: false,
                message: "College not found"
            });
        }

        res.status(200).json({
            success: true,
            college
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Could not fetch college"
        });
    }
};

// 3. ASSOCIATE MY ACCOUNT WITH A COLLEGE
const selectMyCollege = async (req, res) => {
    try {
        const schema = z.object({
            collegeId: z.number().int().positive()
        });

        const validation = schema.safeParse(req.body);

        if (!validation.success) {
            return res.status(400).json({
                success: false,
                errors: validation.error.issues
            });
        }

        const userId = req.user.id;
        const collegeId = validation.data.collegeId;

        const college = await prisma.college.findUnique({
            where: {
                id: collegeId
            }
        });

        if (!college) {
            return res.status(404).json({
                success: false,
                message: "College not found"
            });
        }

        await prisma.user.update({
            where: {
                id: userId
            },
            data: {
                collegeId: collegeId
            }
        });

        res.status(200).json({
            success: true,
            message: "College linked to your account successfully",
            college
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Could not select college"
        });
    }
};

// 4. GET MY COLLEGE
const getMyCollege = async (req, res) => {
    try {
        const user = await prisma.user.findUnique({
            where: {
                id: req.user.id
            },
            include: {
                college: true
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
            college: user.college
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Could not fetch your college"
        });
    }
};

module.exports = {
    getAllColleges,
    getCollegeById,
    selectMyCollege,
    getMyCollege
};