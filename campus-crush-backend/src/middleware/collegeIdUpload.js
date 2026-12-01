const multer = require("multer");

const upload = multer({
    storage: multer.memoryStorage(),

    limits: {
        fileSize: 5 * 1024 * 1024,
        files: 1
    }
});

exports.uploadCollegeId = (req, res, next) => {

    upload.single("collegeIdCard")(req, res, error => {

        if (error) {

            if (error.code === "LIMIT_FILE_SIZE") {
                return res.status(413).json({
                    success: false,
                    message: "College ID card must not exceed 5 MB."
                });
            }

            return res.status(400).json({
                success: false,
                message: "Unable to process the uploaded file."
            });
        }

        next();
    });

};