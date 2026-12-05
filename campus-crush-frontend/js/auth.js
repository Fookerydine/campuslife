document.addEventListener("DOMContentLoaded", () => {

    // DISPLAY MESSAGE

    function showMessage(message, type) {
        const messageBox = document.getElementById("authMessage");

        if (!messageBox) return;

        messageBox.textContent = message;
        messageBox.className = `auth-message ${type}`;
    }


    // SHOW / HIDE PASSWORD

    document.querySelectorAll(".toggle-password").forEach(button => {

        button.addEventListener("click", () => {

            const input = document.getElementById(button.dataset.target);

            if (!input) return;

            if (input.type === "password") {
                input.type = "text";
                button.textContent = "Hide";
            } else {
                input.type = "password";
                button.textContent = "Show";
            }

        });

    });


    // LOAD COLLEGES FROM DATABASE

    const collegeSelect = document.getElementById("collegeId");

    async function loadColleges() {

        if (!collegeSelect) return;

        try {

            collegeSelect.innerHTML =
                '<option value="">Loading colleges...</option>';

            const response = await fetch(`${API_BASE_URL}/colleges`);

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to load colleges.");
            }

            // Supports either a direct array or common object response formats.
            const colleges = Array.isArray(data)
                ? data
                : data.colleges || data.data || [];

            collegeSelect.innerHTML =
                '<option value="">Select your college</option>';

            if (!colleges.length) {

                collegeSelect.innerHTML =
                    '<option value="">No colleges available</option>';

                return;
            }

            colleges.forEach(college => {

                const option = document.createElement("option");

                option.value = college.id;
                option.textContent = college.name;

                collegeSelect.appendChild(option);

            });

        } catch (error) {

            console.error("College loading error:", error);

            collegeSelect.innerHTML =
                '<option value="">Could not load colleges</option>';

            showMessage("Unable to load colleges. Please refresh the page.", "error");

        }

    }

    loadColleges();


    // COLLEGE ID CARD PREVIEW AND VALIDATION

    const collegeIdInput = document.getElementById("collegeIdCard");

    if (collegeIdInput) {

        collegeIdInput.addEventListener("change", () => {

            const file = collegeIdInput.files[0];
            const preview = document.getElementById("collegeIdPreview");

            if (!preview) return;

            preview.innerHTML = "";

            if (!file) return;

            const allowedTypes = [
                "image/jpeg",
                "image/png",
                "application/pdf"
            ];

            if (!allowedTypes.includes(file.type)) {

                showMessage(
                    "Only JPG, PNG and PDF files are allowed.",
                    "error"
                );

                collegeIdInput.value = "";
                return;
            }

            if (file.size > 5 * 1024 * 1024) {

                showMessage(
                    "College ID file must not exceed 5 MB.",
                    "error"
                );

                collegeIdInput.value = "";
                return;
            }

            const fileInfo = document.createElement("p");

            fileInfo.textContent = `Selected: ${file.name}`;
            fileInfo.style.fontSize = "13px";
            fileInfo.style.marginTop = "8px";

            preview.appendChild(fileInfo);

            if (file.type.startsWith("image/")) {

                const image = document.createElement("img");

                image.src = URL.createObjectURL(file);
                image.alt = "College ID preview";
                image.style.maxWidth = "200px";
                image.style.maxHeight = "130px";
                image.style.objectFit = "contain";
                image.style.marginTop = "10px";

                preview.appendChild(image);

            } else {

                const pdfInfo = document.createElement("p");

                pdfInfo.textContent = "PDF document selected.";
                pdfInfo.style.fontSize = "13px";

                preview.appendChild(pdfInfo);

            }

        });

    }


    // LOGIN FORM

    const loginForm = document.getElementById("loginForm");

    if (loginForm) {

        loginForm.addEventListener("submit", async event => {

            event.preventDefault();

            const email = document.getElementById("loginEmail").value.trim();
            const password = document.getElementById("loginPassword").value;

            if (!email || !password) {
                showMessage("Please complete all fields.", "error");
                return;
            }

            try {

                showMessage("Logging in...", "success");

                const response = await fetch(`${API_BASE_URL}/auth/login`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        email,
                        password
                    })
                });

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || "Login failed.");
                }

                sessionStorage.setItem("campusToken", data.token);
                sessionStorage.setItem("campusUser", JSON.stringify(data.user));

                showMessage("Login successful!", "success");

                setTimeout(() => {

                    if (data.user.role === "ADMIN") {
                        window.location.href = "admin.html";
                    } else {
                        window.location.href = "../index.html";
                    }

                }, 700);

            } catch (error) {

                showMessage(
                    error.message || "Unable to connect to server.",
                    "error"
                );

            }

        });

    }


    // REGISTRATION AND EMAIL OTP

    const registerForm = document.getElementById("registerForm");
    const otpSection = document.getElementById("otpSection");

    let pendingVerificationEmail = "";
    let otpCountdownInterval;


    // OTP COUNTDOWN

    function startOtpCountdown() {

        clearInterval(otpCountdownInterval);

        let remaining = 300;

        const timer = document.getElementById("otpTimer");

        if (!timer) return;

        function updateTimer() {

            const minutes = Math.floor(remaining / 60);
            const seconds = remaining % 60;

            timer.textContent =
                `OTP expires in ${minutes}:${String(seconds).padStart(2, "0")}`;

            if (remaining <= 0) {

                clearInterval(otpCountdownInterval);

                timer.textContent = "OTP expired. Request a new OTP.";

                return;
            }

            remaining--;

        }

        updateTimer();

        otpCountdownInterval = setInterval(updateTimer, 1000);

    }


    // REGISTRATION

    if (registerForm) {

        registerForm.addEventListener("submit", async event => {

            event.preventDefault();

            const fullName =
                document.getElementById("fullName").value.trim();

            const email =
                document.getElementById("registerEmail").value.trim();

            const dateOfBirth =
                document.getElementById("dateOfBirth").value;

            const password =
                document.getElementById("registerPassword").value;

            const confirmPassword =
                document.getElementById("confirmPassword").value;

            const termsAccepted =
                document.getElementById("termsAccepted").checked;

            const collegeId =
                document.getElementById("collegeId").value;

            const collegeIdFile =
                collegeIdInput?.files[0];


            // REQUIRED FIELD VALIDATION

            if (
                !fullName ||
                !email ||
                !dateOfBirth ||
                !password ||
                !confirmPassword ||
                !collegeId
            ) {

                showMessage(
                    "Please complete all required fields.",
                    "error"
                );

                return;
            }


            // PASSWORD VALIDATION

            if (password.length < 8 || password.length > 72) {

                showMessage(
                    "Password must contain 8–72 characters.",
                    "error"
                );

                return;
            }

            if (password !== confirmPassword) {

                showMessage(
                    "Passwords do not match.",
                    "error"
                );

                return;
            }


            // TERMS VALIDATION

            if (!termsAccepted) {

                showMessage(
                    "Please accept the Terms and Privacy Policy.",
                    "error"
                );

                return;
            }


            // ID CARD VALIDATION

            if (!collegeIdFile) {

                showMessage(
                    "Please upload your college ID card.",
                    "error"
                );

                return;
            }

            const allowedTypes = [
                "image/jpeg",
                "image/png",
                "application/pdf"
            ];

            if (!allowedTypes.includes(collegeIdFile.type)) {

                showMessage(
                    "Only JPG, PNG and PDF files are allowed.",
                    "error"
                );

                return;
            }

            if (collegeIdFile.size > 5 * 1024 * 1024) {

                showMessage(
                    "College ID file must not exceed 5 MB.",
                    "error"
                );

                return;
            }


            // CREATE FORMDATA

            const formData = new FormData();

            formData.append("name", fullName);
            formData.append("email", email);
            formData.append("password", password);
            formData.append("dateOfBirth", dateOfBirth);
            formData.append("collegeId", collegeId);
            formData.append("collegeIdCard", collegeIdFile);


            // SEND REGISTRATION REQUEST

            try {

                const submitButton =
                    registerForm.querySelector('button[type="submit"]');

                submitButton.disabled = true;

                showMessage("Creating your account...", "success");

                const response = await fetch(
                    `${API_BASE_URL}/auth/register`,
                    {
                        method: "POST",
                        body: formData
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || "Registration failed.");
                }

                registerForm.style.display = "none";

if (otpSection) {
    otpSection.style.display = "none";
}

showMessage(
    "Registration successful! Your college ID is pending verification. Please log in.",
    "success"
);

setTimeout(() => {
    window.location.href = "login.html";
}, 2000);

            } catch (error) {

                showMessage(
                    error.message || "Unable to connect to server.",
                    "error"
                );

            } finally {

                const submitButton =
                    registerForm.querySelector('button[type="submit"]');

                if (submitButton) {
                    submitButton.disabled = false;
                }

            }

        });

    }


    // VERIFY ACCOUNT EMAIL OTP

    const verifyOtpButton =
        document.getElementById("verifyOtpButton");

    if (verifyOtpButton) {

        verifyOtpButton.addEventListener("click", async () => {

            const otp =
                document.getElementById("emailOtp").value.trim();

            if (!/^\d{6}$/.test(otp)) {

                showMessage(
                    "Enter a valid six-digit OTP.",
                    "error"
                );

                return;
            }

            try {

                showMessage("Verifying your email...", "success");

                const response = await fetch(
                    `${API_BASE_URL}/auth/verify-email/confirm`,
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            email: pendingVerificationEmail,
                            otp
                        })
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.message || "OTP verification failed."
                    );
                }

                clearInterval(otpCountdownInterval);

                showMessage(
                    "Email verified successfully! Redirecting to login...",
                    "success"
                );

                setTimeout(() => {
                    window.location.href = "login.html";
                }, 1500);

            } catch (error) {

                showMessage(
                    error.message || "OTP verification failed.",
                    "error"
                );

            }

        });

    }


    // RESEND ACCOUNT EMAIL OTP

    const resendOtpButton =
        document.getElementById("resendOtpButton");

    if (resendOtpButton) {

        resendOtpButton.addEventListener("click", async () => {

            if (!pendingVerificationEmail) {

                showMessage(
                    "Registration email not found. Please register again.",
                    "error"
                );

                return;
            }

            try {

                showMessage("Requesting a new OTP...", "success");

                const response = await fetch(
                    `${API_BASE_URL}/auth/verify-email/request`,
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            email: pendingVerificationEmail
                        })
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.message || "Could not resend OTP."
                    );
                }

                document.getElementById("emailOtp").value = "";

                startOtpCountdown();

                showMessage(data.message, "success");

            } catch (error) {

                showMessage(
                    error.message || "Could not resend OTP.",
                    "error"
                );

            }

        });

    }

});
