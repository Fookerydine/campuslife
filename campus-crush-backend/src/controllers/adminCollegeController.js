const prisma = require("../config/database");
const { z } = require("zod");

// Validation schemas
const collegeSchema = z.object({
    name: z.string().trim().min(2).max(150),
    city: z.string().trim().min(2).max(100),
    state: z.string().trim().min(2).max(100)
});

// GET ALL COLLEGES
const getAllColleges = async (req, res) => {
    try {
        const search = typeof req.query.search === "string"
            ? req.query.search.trim()
            : "";

        const status = req.query.status || "ALL";

        if (!["ALL", "ACTIVE", "INACTIVE"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid college status filter"
            });
        }

        const where = {
            ...(status === "ACTIVE" ? { isActive: true } : {}),
            ...(status === "INACTIVE" ? { isActive: false } : {}),

            ...(search ? {
                OR: [
                    { name: { contains: search } },
                    { city: { contains: search } },
                    { state: { contains: search } }
                ]
            } : {})
        };

        const colleges = await prisma.college.findMany({
            where,
            include: {
                _count: {
                    select: {
                        users: true,
                        verifications: true,
                        societies: true
                    }
                }
            },
            orderBy: {
                name: "asc"
            }
        });

        return res.status(200).json({
            success: true,
            count: colleges.length,
            colleges
        });

    } catch (error) {
        console.error("Get all colleges error:", error);

        return res.status(500).json({
            success: false,
            message: "Could not fetch colleges"
        });
    }
};


// GET COLLEGE BY ID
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
                        users: true,
                        verifications: true,
                        societies: true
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

        return res.status(200).json({
            success: true,
            college
        });

    } catch (error) {
        console.error("Get college details error:", error);

        return res.status(500).json({
            success: false,
            message: "Could not fetch college details"
        });
    }
};


// CREATE COLLEGE
const createCollege = async (req, res) => {
    try {
        const validation = collegeSchema.safeParse(req.body);

        if (!validation.success) {
            return res.status(400).json({
                success: false,
                errors: validation.error.issues
            });
        }

        const { name, city, state } = validation.data;

        const existingCollege = await prisma.college.findFirst({
            where: {
                name,
                city,
                state
            }
        });

        if (existingCollege) {
            return res.status(409).json({
                success: false,
                message: "This college already exists"
            });
        }

        const college = await prisma.college.create({
            data: {
                name,
                city,
                state,
                isActive: true
            }
        });

        return res.status(201).json({
            success: true,
            message: "College created successfully",
            college
        });

    }  catch (error) {
    console.error("CREATE COLLEGE FAILED");
    console.error("Error name:", error.name);
    console.error("Error code:", error.code);
    console.error("Error message:", error.message);
    console.error("Error metadata:", error.meta);
    console.error("Full error:", error);

    return res.status(500).json({
        success: false,
        message: "Could not create college"
    });
}
};


// UPDATE COLLEGE
const updateCollege = async (req, res) => {
    try {
        const collegeId = Number(req.params.id);

        if (!Number.isInteger(collegeId) || collegeId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid college ID"
            });
        }

        const validation = collegeSchema.partial().safeParse(req.body);

        if (
            !validation.success ||
            Object.keys(validation.success ? validation.data : {}).length === 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Provide at least one valid college field",
                errors: validation.success ? undefined : validation.error.issues
            });
        }

        const existingCollege = await prisma.college.findUnique({
            where: { id: collegeId }
        });

        if (!existingCollege) {
            return res.status(404).json({
                success: false,
                message: "College not found"
            });
        }

        const updatedData = {
            name: validation.data.name ?? existingCollege.name,
            city: validation.data.city ?? existingCollege.city,
            state: validation.data.state ?? existingCollege.state
        };

        const duplicateCollege = await prisma.college.findFirst({
            where: {
                id: { not: collegeId },
                name: updatedData.name,
                city: updatedData.city,
                state: updatedData.state
            }
        });

        if (duplicateCollege) {
            return res.status(409).json({
                success: false,
                message: "Another college with these details already exists"
            });
        }

        const college = await prisma.college.update({
            where: { id: collegeId },
            data: updatedData
        });

        return res.status(200).json({
            success: true,
            message: "College updated successfully",
            college
        });

    } catch (error) {
        console.error("Update college error:", error);

        return res.status(500).json({
            success: false,
            message: "Could not update college"
        });
    }
};


// DEACTIVATE COLLEGE
const deactivateCollege = async (req, res) => {
    try {
        const collegeId = Number(req.params.id);

        if (!Number.isInteger(collegeId) || collegeId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid college ID"
            });
        }

        const college = await prisma.college.findUnique({
            where: { id: collegeId }
        });

        if (!college) {
            return res.status(404).json({
                success: false,
                message: "College not found"
            });
        }

        if (!college.isActive) {
            return res.status(400).json({
                success: false,
                message: "College is already inactive"
            });
        }

        const updatedCollege = await prisma.college.update({
            where: { id: collegeId },
            data: {
                isActive: false
            }
        });

        return res.status(200).json({
            success: true,
            message: "College deactivated successfully. Existing student records have been preserved.",
            college: updatedCollege
        });

    } catch (error) {
        console.error("Deactivate college error:", error);

        return res.status(500).json({
            success: false,
            message: "Could not deactivate college"
        });
    }
};


module.exports = {
    getAllColleges,
    getCollegeById,
    createCollege,
    updateCollege,
    deactivateCollege
};
