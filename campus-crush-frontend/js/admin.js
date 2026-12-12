document.addEventListener("DOMContentLoaded", () => {

    const token = localStorage.getItem("campusToken");
    const storedUser = localStorage.getItem("campusUser");

    // AUTHENTICATION CHECK
    if (!token || !storedUser) {
        window.location.href = "login.html";
        return;
    }

    let user;

    try {
        user = JSON.parse(storedUser);
    } catch (error) {
        localStorage.removeItem("campusToken");
        localStorage.removeItem("campusUser");
        window.location.href = "login.html";
        return;
    }

    // ADMIN ROLE CHECK
    if (user.role !== "ADMIN") {
        window.location.href = "../index.html";
        return;
    }

    document.getElementById("adminName").textContent =
        user.name || "Administrator";

    // =====================================================
    // EXISTING VERIFICATION ELEMENTS
    // =====================================================

    const requestsBody = document.getElementById(
        "verificationRequestsBody"
    );

    const messageBox = document.getElementById(
        "verificationMessage"
    );

    const idCardModal = document.getElementById("idCardModal");
    const idCardFrame = document.getElementById("idCardFrame");

    let currentObjectUrl = null;

    // =====================================================
    // API REQUEST HELPER
    // =====================================================

    async function apiRequest(endpoint, options = {}) {

        const response = await fetch(
            `${API_BASE_URL}${endpoint}`,
            {
                ...options,
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json",
                    ...(options.headers || {})
                }
            }
        );

        let data = {};

        try {
            data = await response.json();
        } catch (_) {
            // Handles empty or non-JSON responses.
        }

        if (!response.ok) {
            throw new Error(
                data.message || "Something went wrong."
            );
        }

        return data;
    }

    // =====================================================
    // DASHBOARD STATISTICS
    // =====================================================

    async function loadDashboardStats() {

        try {

            const data = await apiRequest(
                "/admin/verification/dashboard"
            );

            const stats = data.stats;

            document.getElementById("totalUsers").textContent =
                stats.users.total;

            document.getElementById("totalColleges").textContent =
                stats.colleges.total;

            document.getElementById("pendingVerifications").textContent =
                stats.collegeVerifications.pending;

            document.getElementById("approvedVerifications").textContent =
                stats.collegeVerifications.approved;

        } catch (error) {
            console.error("Dashboard stats error:", error);
        }
    }

    // =====================================================
    // COLLEGE VERIFICATION REQUESTS
    // =====================================================

    async function loadVerificationRequests() {

        requestsBody.innerHTML = `
            <tr>
                <td colspan="6">Loading requests...</td>
            </tr>
        `;

        try {

            const data = await apiRequest(
                "/admin/verification/college/pending"
            );

            const requests = data.requests || [];

            if (requests.length === 0) {
                requestsBody.innerHTML = `
                    <tr>
                        <td colspan="6">
                            No pending verification requests.
                        </td>
                    </tr>
                `;
                return;
            }

            requestsBody.innerHTML = "";

            requests.forEach(request => {

                const row = document.createElement("tr");

                const values = [
                    request.user?.name || "N/A",
                    request.user?.email || "N/A",
                    request.college?.name || "N/A",
                    request.collegeEmail || "Not provided"
                ];

                values.forEach(value => {
                    const cell = document.createElement("td");
                    cell.textContent = value;
                    row.appendChild(cell);
                });

                // STATUS
                const statusCell = document.createElement("td");
                const statusBadge = document.createElement("span");

                statusBadge.className = "status-pending";
                statusBadge.textContent = request.status;

                statusCell.appendChild(statusBadge);
                row.appendChild(statusCell);

                // ACTIONS
                const actionCell = document.createElement("td");

                const viewButton = document.createElement("button");
                viewButton.className = "view-id-btn";
                viewButton.textContent = "View ID";

                viewButton.addEventListener("click", () => {
                    viewCollegeIdCard(request.id);
                });

                actionCell.appendChild(viewButton);

                const approveButton = document.createElement("button");
                approveButton.className = "approve-btn";
                approveButton.textContent = "Approve";

                approveButton.addEventListener("click", () => {
                    approveRequest(request.id);
                });

                actionCell.appendChild(approveButton);

                const rejectButton = document.createElement("button");
                rejectButton.className = "reject-btn";
                rejectButton.textContent = "Reject";

                rejectButton.addEventListener("click", () => {
                    rejectRequest(request.id);
                });

                actionCell.appendChild(rejectButton);

                row.appendChild(actionCell);
                requestsBody.appendChild(row);
            });

        } catch (error) {

            console.error("Verification requests error:", error);

            requestsBody.innerHTML = `
                <tr>
                    <td colspan="6">
                        Could not load requests: ${error.message}
                    </td>
                </tr>
            `;
        }
    }

    // VIEW PRIVATE COLLEGE ID CARD
    async function viewCollegeIdCard(id) {

        try {

            messageBox.textContent = "Loading ID card...";
            messageBox.style.color = "blue";

            const response = await fetch(
                `${API_BASE_URL}/admin/verification/college/${id}/id-card`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (!response.ok) {

                let errorMessage = "Could not load ID card.";

                try {
                    const errorData = await response.json();
                    errorMessage = errorData.message || errorMessage;
                } catch (_) {}

                throw new Error(errorMessage);
            }

            const blob = await response.blob();

            const allowedTypes = [
                "image/jpeg",
                "image/png",
                "application/pdf"
            ];

            if (!allowedTypes.includes(blob.type)) {
                throw new Error("Unsupported ID card file type.");
            }

            if (currentObjectUrl) {
                URL.revokeObjectURL(currentObjectUrl);
            }

            currentObjectUrl = URL.createObjectURL(blob);

            idCardFrame.src = currentObjectUrl;
            idCardModal.hidden = false;

            messageBox.textContent = "";

        } catch (error) {

            console.error("ID card preview error:", error);

            messageBox.textContent = error.message;
            messageBox.style.color = "red";
        }
    }

    // CLOSE ID CARD MODAL
    function closeIdCardModal() {

        idCardModal.hidden = true;
        idCardFrame.src = "about:blank";

        if (currentObjectUrl) {
            URL.revokeObjectURL(currentObjectUrl);
            currentObjectUrl = null;
        }
    }

    document.getElementById("closeIdCardModal")
        .addEventListener("click", closeIdCardModal);

    idCardModal.addEventListener("click", event => {
        if (event.target === idCardModal) {
            closeIdCardModal();
        }
    });

    // APPROVE REQUEST
    async function approveRequest(id) {

        const confirmed = confirm(
            "Are you sure you want to approve this college verification?"
        );

        if (!confirmed) return;

        try {

            await apiRequest(
                `/admin/verification/college/${id}/approve`,
                { method: "PATCH" }
            );

            messageBox.textContent =
                "Verification approved successfully.";

            messageBox.style.color = "green";

            await loadVerificationRequests();
            await loadDashboardStats();

        } catch (error) {

            messageBox.textContent = error.message;
            messageBox.style.color = "red";
        }
    }

    // REJECT REQUEST
    async function rejectRequest(id) {

        const reason = prompt(
            "Enter the reason for rejecting this verification:"
        );

        if (reason === null) return;

        if (!reason.trim()) {
            alert("A rejection reason is required.");
            return;
        }

        try {

            await apiRequest(
                `/admin/verification/college/${id}/reject`,
                {
                    method: "PATCH",
                    body: JSON.stringify({
                        rejectionReason: reason.trim()
                    })
                }
            );

            messageBox.textContent =
                "Verification rejected successfully.";

            messageBox.style.color = "green";

            await loadVerificationRequests();
            await loadDashboardStats();

        } catch (error) {

            messageBox.textContent = error.message;
            messageBox.style.color = "red";
        }
    }

    // =====================================================
    // USER MANAGEMENT
    // =====================================================

    const usersTableBody = document.getElementById("usersTableBody");
    const usersMessage = document.getElementById("usersMessage");
    const userSearch = document.getElementById("userSearch");
    const userStatusFilter = document.getElementById("userStatusFilter");

    const usersPrevPage = document.getElementById("usersPrevPage");
    const usersNextPage = document.getElementById("usersNextPage");
    const usersPageInfo = document.getElementById("usersPageInfo");

    let usersPage = 1;
    const usersLimit = 10;
    let usersTotalPages = 1;
    let searchTimer = null;

    // Safe date formatting
    function formatDate(date) {

        if (!date) return "N/A";

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) {
            return "N/A";
        }

        return parsedDate.toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric"
        });
    }

    // Profile image URL
    function getProfileImageUrl(image) {

        if (!image) return "";

        if (
            image.startsWith("http://") ||
            image.startsWith("https://")
        ) {
            return image;
        }

        return `${API_BASE_URL.replace(/\/api\/?$/, "")}/${image.replace(/^\/+/, "")}`;
    }

    // Display user message
    function showUsersMessage(message, color = "red") {

        usersMessage.textContent = message;
        usersMessage.style.color = color;
    }

    // Load users
    async function loadUsers() {

        usersTableBody.innerHTML = `
            <tr>
                <td colspan="7">Loading students...</td>
            </tr>
        `;

        usersPrevPage.disabled = true;
        usersNextPage.disabled = true;

        try {

            const search = userSearch.value.trim();
            const status = userStatusFilter.value;

            const params = new URLSearchParams({
                page: usersPage,
                limit: usersLimit,
                search,
                status
            });

            const data = await apiRequest(
                `/admin/users?${params.toString()}`
            );

            const users = data.users || [];

            // Pagination data
            const pagination = data.pagination || {};

            usersTotalPages = Math.max(
                1,
                Number(pagination.totalPages) || 1
            );

            usersPageInfo.textContent =
                `Page ${usersPage} of ${usersTotalPages}`;

            usersPrevPage.disabled = usersPage <= 1;
            usersNextPage.disabled = usersPage >= usersTotalPages;

            usersTableBody.innerHTML = "";

            if (users.length === 0) {

                usersTableBody.innerHTML = `
                    <tr>
                        <td colspan="7">
                            No students found.
                        </td>
                    </tr>
                `;

                return;
            }

            users.forEach(student => {

                const row = document.createElement("tr");

                // STUDENT PROFILE
                const studentCell = document.createElement("td");

                const studentContainer = document.createElement("div");
                studentContainer.style.display = "flex";
                studentContainer.style.alignItems = "center";
                studentContainer.style.gap = "10px";

                const imageUrl = getProfileImageUrl(
    student.profile?.profileImage
);

const avatar = document.createElement("div");

avatar.style.width = "42px";
avatar.style.height = "42px";
avatar.style.minWidth = "42px";
avatar.style.borderRadius = "50%";
avatar.style.display = "flex";
avatar.style.alignItems = "center";
avatar.style.justifyContent = "center";
avatar.style.overflow = "hidden";
avatar.style.fontSize = "18px";
avatar.style.fontWeight = "600";
avatar.style.background = "#e8e0ff";
avatar.style.color = "#6941c6";

if (imageUrl) {

    const img = document.createElement("img");

    img.src = imageUrl;
    img.alt = student.name || "Student";
    img.style.width = "100%";
    img.style.height = "100%";
    img.style.objectFit = "cover";

    img.onerror = () => {
        avatar.innerHTML = "";
        avatar.textContent =
            (student.name || "U").trim().charAt(0).toUpperCase();
    };

    avatar.appendChild(img);

} else {

    avatar.textContent =
        (student.name || "U").trim().charAt(0).toUpperCase();
}

                const name = document.createElement("span");
                name.textContent = student.name || "Unknown Student";

                studentContainer.appendChild(avatar);
                studentContainer.appendChild(name);

                studentCell.appendChild(studentContainer);
                row.appendChild(studentCell);

                // EMAIL
                const emailCell = document.createElement("td");
                emailCell.textContent = student.email || "N/A";
                row.appendChild(emailCell);

                // COLLEGE
                const collegeCell = document.createElement("td");

                const collegeName = student.college?.name || "Not selected";
                const collegeLocation = [
                    student.college?.city,
                    student.college?.state
                ].filter(Boolean).join(", ");

                collegeCell.textContent = collegeLocation
                    ? `${collegeName} (${collegeLocation})`
                    : collegeName;

                row.appendChild(collegeCell);

                // COLLEGE VERIFICATION
                const verificationCell = document.createElement("td");

                const verificationBadge = document.createElement("span");

                verificationBadge.textContent =
                    student.isCollegeVerified ? "Verified" : "Not Verified";

                verificationBadge.className =
                    student.isCollegeVerified
                        ? "status-approved"
                        : "status-pending";

                verificationCell.appendChild(verificationBadge);
                row.appendChild(verificationCell);

                // ACCOUNT STATUS
                const statusCell = document.createElement("td");

                const statusBadge = document.createElement("span");

                statusBadge.textContent =
                    student.isSuspended ? "Suspended" : "Active";

                statusBadge.className =
                    student.isSuspended
                        ? "status-rejected"
                        : "status-approved";

                statusCell.appendChild(statusBadge);
                row.appendChild(statusCell);

                // JOINED DATE
                const joinedCell = document.createElement("td");
                joinedCell.textContent = formatDate(student.createdAt);
                row.appendChild(joinedCell);

                // ACTIONS
                const actionCell = document.createElement("td");

                const detailsButton = document.createElement("button");
                detailsButton.className = "view-id-btn";
                detailsButton.textContent = "Details";

                detailsButton.addEventListener("click", () => {
                    viewStudentDetails(student.id);
                });

                actionCell.appendChild(detailsButton);

                const statusButton = document.createElement("button");

                if (student.isSuspended) {

                    statusButton.className = "approve-btn";
                    statusButton.textContent = "Reactivate";

                    statusButton.addEventListener("click", () => {
                        reactivateStudent(student.id);
                    });

                } else {

                    statusButton.className = "reject-btn";
                    statusButton.textContent = "Suspend";

                    statusButton.addEventListener("click", () => {
                        suspendStudent(student.id);
                    });
                }

                actionCell.appendChild(statusButton);

// DELETE BUTTON
const deleteButton = document.createElement("button");

deleteButton.className = "reject-btn";
deleteButton.textContent = "Delete";

deleteButton.style.marginLeft = "5px";

deleteButton.addEventListener("click", () => {
    deleteStudent(student.id, student.name);
});

actionCell.appendChild(deleteButton);

row.appendChild(actionCell);

usersTableBody.appendChild(row);
            });

        } catch (error) {

            console.error("Load users error:", error);

            usersTableBody.innerHTML = `
                <tr>
                    <td colspan="7">
                        Could not load students: ${error.message}
                    </td>
                </tr>
            `;

            showUsersMessage(error.message);
        }
    }

    // SEARCH
    userSearch.addEventListener("input", () => {

        clearTimeout(searchTimer);

        searchTimer = setTimeout(() => {
            usersPage = 1;
            loadUsers();
        }, 400);
    });

    // STATUS FILTER
    userStatusFilter.addEventListener("change", () => {
        usersPage = 1;
        loadUsers();
    });

    // REFRESH USERS
    document.getElementById("refreshUsers")
        .addEventListener("click", () => {
            loadUsers();
        });

    // PREVIOUS PAGE
    usersPrevPage.addEventListener("click", () => {

        if (usersPage > 1) {
            usersPage--;
            loadUsers();
        }
    });

    // NEXT PAGE
    usersNextPage.addEventListener("click", () => {

        if (usersPage < usersTotalPages) {
            usersPage++;
            loadUsers();
        }
    });

    // =====================================================
    // STUDENT DETAILS
    // =====================================================

    async function viewStudentDetails(id) {

        try {

            const data = await apiRequest(
                `/admin/users/${id}`
            );

            const student = data.user;

            if (!student) {
                throw new Error("Student details not found.");
            }

            const profile = student.profile || {};
            const college = student.college || {};

            const details = [
                `Name: ${student.name || "N/A"}`,
                `Email: ${student.email || "N/A"}`,
                `College: ${college.name || "Not selected"}`,
                `City: ${college.city || "N/A"}`,
                `State: ${college.state || "N/A"}`,
                `Course: ${profile.course || "N/A"}`,
                `Graduation Year: ${profile.graduationYear || "N/A"}`,
                `Bio: ${profile.bio || "N/A"}`,
                `Age Verified: ${student.isAgeVerified ? "Yes" : "No"}`,
                `College Verified: ${student.isCollegeVerified ? "Yes" : "No"}`,
                `Account Status: ${student.isSuspended ? "Suspended" : "Active"}`,
                `Suspension Reason: ${student.suspensionsReason || "N/A"}`,
                `Joined: ${formatDate(student.createdAt)}`
            ];

            alert(details.join("\n\n"));

        } catch (error) {

            console.error("Student details error:", error);
            showUsersMessage(error.message);
        }
    }

    // =====================================================
    // SUSPEND STUDENT
    // =====================================================

    async function suspendStudent(id) {

        const reason = prompt(
            "Enter the reason for suspending this student:"
        );

        if (reason === null) return;

        if (!reason.trim()) {
            alert("A suspension reason is required.");
            return;
        }

        const confirmed = confirm(
            "Are you sure you want to suspend this student?"
        );

        if (!confirmed) return;

        try {

            await apiRequest(
                `/admin/users/${id}/suspend`,
                {
                    method: "PATCH",
                    body: JSON.stringify({
                        reason: reason.trim()
                    })
                }
            );

            showUsersMessage(
                "Student account suspended successfully.",
                "green"
            );

            await loadUsers();
            await loadDashboardStats();

        } catch (error) {

            console.error("Suspend student error:", error);
            showUsersMessage(error.message);
        }
    }

    // =====================================================
    // REACTIVATE STUDENT
    // =====================================================

    async function reactivateStudent(id) {

        const confirmed = confirm(
            "Are you sure you want to reactivate this student account?"
        );

        if (!confirmed) return;

        const reason = prompt(
            "Enter an optional reason for reactivating this account:"
        );

        if (reason === null) return;

        try {

            await apiRequest(
                `/admin/users/${id}/reactivate`,
                {
                    method: "PATCH",
                    body: JSON.stringify({
                        reason: reason.trim()
                    })
                }
            );

            showUsersMessage(
                "Student account reactivated successfully.",
                "green"
            );

            await loadUsers();
            await loadDashboardStats();

        } catch (error) {

            console.error("Reactivate student error:", error);
            showUsersMessage(error.message);
        }
    }


// =====================================================
// DELETE STUDENT
// =====================================================

async function deleteStudent(id, studentName) {

    const confirmed = confirm(
        `WARNING: You are about to permanently delete ${studentName}.\n\n` +
        "This action cannot be undone. The student's profile, posts, " +
        "comments, connections and other associated records may be deleted.\n\n" +
        "Do you want to continue?"
    );

    if (!confirmed) return;

    const finalConfirmation = prompt(
        `Type DELETE to permanently delete ${studentName}:`
    );

    if (finalConfirmation !== "DELETE") {
        alert("Deletion cancelled.");
        return;
    }

    try {

        await apiRequest(
            `/admin/users/${id}`,
            {
                method: "DELETE"
            }
        );

        showUsersMessage(
            "Student account permanently deleted.",
            "green"
        );

        await loadUsers();
        await loadDashboardStats();
        await loadActivityHistory();

    } catch (error) {

        console.error("Delete student error:", error);

        showUsersMessage(error.message);

        alert(error.message);
    }
}
    
    // =====================================================
// COLLEGE MANAGEMENT
// =====================================================

const collegesTableBody = document.getElementById("collegesTableBody");
const collegesMessage = document.getElementById("collegesMessage");

const collegeSearch = document.getElementById("collegeSearch");
const collegeStatusFilter = document.getElementById("collegeStatusFilter");

const collegeModal = document.getElementById("collegeModal");
const collegeForm = document.getElementById("collegeForm");

const collegeModalTitle = document.getElementById("collegeModalTitle");

const collegeIdInput = document.getElementById("collegeId");
const collegeNameInput = document.getElementById("collegeName");
const collegeCityInput = document.getElementById("collegeCity");
const collegeStateInput = document.getElementById("collegeState");

const saveCollegeBtn = document.getElementById("saveCollegeBtn");

let collegesSearchTimer = null;

// SHOW MESSAGE
function showCollegesMessage(message, color = "red") {
    collegesMessage.textContent = message;
    collegesMessage.style.color = color;
}

// LOAD COLLEGES
async function loadColleges() {

    collegesTableBody.innerHTML = `
        <tr>
            <td colspan="8">Loading colleges...</td>
        </tr>
    `;

    try {

        const params = new URLSearchParams({
            search: collegeSearch.value.trim(),
            status: collegeStatusFilter.value
        });

        const data = await apiRequest(
            `/admin/colleges?${params.toString()}`
        );

        if (!data.success) {
            throw new Error(data.message || "Could not load colleges.");
        }

        renderColleges(data.colleges || []);

    } catch (error) {

        console.error("Load colleges error:", error);

        collegesTableBody.innerHTML = `
            <tr>
                <td colspan="8">
                    Could not load colleges: ${error.message}
                </td>
            </tr>
        `;

        showCollegesMessage(error.message);
    }
}

// RENDER COLLEGES
function renderColleges(colleges) {

    collegesTableBody.innerHTML = "";

    if (colleges.length === 0) {

        collegesTableBody.innerHTML = `
            <tr>
                <td colspan="8">No colleges found.</td>
            </tr>
        `;

        return;
    }

    colleges.forEach(college => {

        const row = document.createElement("tr");

        // COLLEGE NAME
        const nameCell = document.createElement("td");
        nameCell.textContent = college.name || "N/A";
        row.appendChild(nameCell);

        // CITY
        const cityCell = document.createElement("td");
        cityCell.textContent = college.city || "N/A";
        row.appendChild(cityCell);

        // STATE
        const stateCell = document.createElement("td");
        stateCell.textContent = college.state || "N/A";
        row.appendChild(stateCell);

        // STUDENTS
        const studentsCell = document.createElement("td");
        studentsCell.textContent = college._count?.users ?? 0;
        row.appendChild(studentsCell);

        // VERIFICATIONS
        const verificationsCell = document.createElement("td");
        verificationsCell.textContent =
            college._count?.verifications ?? 0;
        row.appendChild(verificationsCell);

        // SOCIETIES
        const societiesCell = document.createElement("td");
        societiesCell.textContent =
            college._count?.societies ?? 0;
        row.appendChild(societiesCell);

        // STATUS
        const statusCell = document.createElement("td");
        const statusBadge = document.createElement("span");

        statusBadge.textContent =
            college.isActive ? "Active" : "Inactive";

        statusBadge.className =
            college.isActive
                ? "status-approved"
                : "status-rejected";

        statusCell.appendChild(statusBadge);
        row.appendChild(statusCell);

        // ACTIONS
        const actionsCell = document.createElement("td");

        // EDIT BUTTON
        const editButton = document.createElement("button");

        editButton.className = "view-id-btn";
        editButton.textContent = "Edit";

        editButton.addEventListener("click", () => {
            openCollegeModal(college);
        });

        actionsCell.appendChild(editButton);

        // DEACTIVATE BUTTON
        if (college.isActive) {

            const deactivateButton = document.createElement("button");

            deactivateButton.className = "reject-btn";
            deactivateButton.textContent = "Deactivate";

            deactivateButton.addEventListener("click", () => {
                deactivateCollege(college.id);
            });

            actionsCell.appendChild(deactivateButton);
        }

        row.appendChild(actionsCell);

        collegesTableBody.appendChild(row);
    });
}

// OPEN ADD / EDIT MODAL
function openCollegeModal(college = null) {

    collegeForm.reset();

    if (college) {

        collegeModalTitle.textContent = "Edit College";

        collegeIdInput.value = college.id;
        collegeNameInput.value = college.name;
        collegeCityInput.value = college.city;
        collegeStateInput.value = college.state;

        saveCollegeBtn.textContent = "Update College";

    } else {

        collegeModalTitle.textContent = "Add College";

        collegeIdInput.value = "";

        saveCollegeBtn.textContent = "Save College";
    }

    collegeModal.hidden = false;
}

// CLOSE MODAL
function closeCollegeModal() {

    collegeModal.hidden = true;
    collegeForm.reset();
    collegeIdInput.value = "";
}

document.getElementById("addCollegeBtn")
    .addEventListener("click", () => {
        openCollegeModal();
    });

document.getElementById("closeCollegeModal")
    .addEventListener("click", closeCollegeModal);

collegeModal.addEventListener("click", event => {

    if (event.target === collegeModal) {
        closeCollegeModal();
    }
});

// CREATE / UPDATE COLLEGE
collegeForm.addEventListener("submit", async event => {

    event.preventDefault();

    const collegeId = collegeIdInput.value;

    const collegeData = {
        name: collegeNameInput.value.trim(),
        city: collegeCityInput.value.trim(),
        state: collegeStateInput.value.trim()
    };

    if (
        !collegeData.name ||
        !collegeData.city ||
        !collegeData.state
    ) {
        showCollegesMessage("All college fields are required.");
        return;
    }

    saveCollegeBtn.disabled = true;
    saveCollegeBtn.textContent = "Saving...";

    try {

        if (collegeId) {

            await apiRequest(
                `/admin/colleges/${collegeId}`,
                {
                    method: "PATCH",
                    body: JSON.stringify(collegeData)
                }
            );

            showCollegesMessage(
                "College updated successfully.",
                "green"
            );

        } else {

            await apiRequest(
                "/admin/colleges",
                {
                    method: "POST",
                    body: JSON.stringify(collegeData)
                }
            );

            showCollegesMessage(
                "College added successfully.",
                "green"
            );
        }

        closeCollegeModal();

        await loadColleges();
        await loadDashboardStats();

    } catch (error) {

        console.error("Save college error:", error);

        showCollegesMessage(error.message);

    } finally {

        saveCollegeBtn.disabled = false;

        saveCollegeBtn.textContent =
            collegeId ? "Update College" : "Save College";
    }
});

// DEACTIVATE COLLEGE
async function deactivateCollege(id) {

    const confirmed = confirm(
        "Are you sure you want to deactivate this college?\n\nExisting student records will be preserved."
    );

    if (!confirmed) return;

    try {

        await apiRequest(
            `/admin/colleges/${id}/deactivate`,
            {
                method: "PATCH"
            }
        );

        showCollegesMessage(
            "College deactivated successfully.",
            "green"
        );

        await loadColleges();
        await loadDashboardStats();

    } catch (error) {

        console.error("Deactivate college error:", error);

        showCollegesMessage(error.message);
    }
}

// SEARCH COLLEGES
collegeSearch.addEventListener("input", () => {

    clearTimeout(collegesSearchTimer);

    collegesSearchTimer = setTimeout(() => {
        loadColleges();
    }, 400);
});

// FILTER COLLEGES
collegeStatusFilter.addEventListener("change", () => {
    loadColleges();
});

// REFRESH COLLEGES
document.getElementById("refreshColleges")
    .addEventListener("click", () => {
        loadColleges();
    });


// ==========================================
// ADMIN ACTIVITY HISTORY
// ==========================================

const activityTableBody = document.getElementById("activityTableBody");
const activityMessage = document.getElementById("activityMessage");

const refreshActivityBtn = document.getElementById("refreshActivity");
const activityPrevPage = document.getElementById("activityPrevPage");
const activityNextPage = document.getElementById("activityNextPage");
const activityPageInfo = document.getElementById("activityPageInfo");

let activityPage = 1;
const activityLimit = 10;
let activityTotalPages = 1;


// Escape HTML before displaying API data
function escapeActivityText(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}


// Display activity history
async function loadActivityHistory() {
    if (!activityTableBody) return;

    try {
        activityTableBody.innerHTML = `
            <tr>
                <td colspan="5">Loading activity history...</td>
            </tr>
        `;

        if (activityMessage) {
            activityMessage.textContent = "";
        }

        const data = await apiRequest(
            `/admin/users/actions/history?page=${activityPage}&limit=${activityLimit}`
        );

        if (!data.success) {
            throw new Error(data.message || "Could not load activity history");
        }

        const actions = data.actions || [];

        activityTotalPages = data.pagination?.totalPages || 1;

        if (actions.length === 0) {
            activityTableBody.innerHTML = `
                <tr>
                    <td colspan="5">No administrative activity found.</td>
                </tr>
            `;
        } else {
            activityTableBody.innerHTML = actions.map(action => {
                const actionName = escapeActivityText(
                    action.action || "UNKNOWN"
                );

                const reason = escapeActivityText(
                    action.reason || "No reason provided"
                );

                const adminId = escapeActivityText(action.adminId);
                const targetUserId = escapeActivityText(action.targetUserId);

                const date = action.createdAt
                    ? new Date(action.createdAt).toLocaleString()
                    : "Unknown";

                const safeDate = escapeActivityText(date);

                return `
                    <tr>
                        <td>#${adminId}</td>
                        <td>#${targetUserId}</td>
                        <td>
                            <span class="activity-action">
                                ${actionName}
                            </span>
                        </td>
                        <td>${reason}</td>
                        <td>${safeDate}</td>
                    </tr>
                `;
            }).join("");
        }

        if (activityPageInfo) {
            activityPageInfo.textContent =
                `Page ${activityPage} of ${activityTotalPages}`;
        }

        if (activityPrevPage) {
            activityPrevPage.disabled = activityPage <= 1;
        }

        if (activityNextPage) {
            activityNextPage.disabled =
                activityPage >= activityTotalPages;
        }

    } catch (error) {
        console.error("Activity history error:", error);

        activityTableBody.innerHTML = `
            <tr>
                <td colspan="5">Failed to load activity history.</td>
            </tr>
        `;

        if (activityMessage) {
            activityMessage.textContent =
                error.message || "Something went wrong.";
        }
    }
}


// Refresh activity history
if (refreshActivityBtn) {
    refreshActivityBtn.addEventListener("click", () => {
        activityPage = 1;
        loadActivityHistory();
    });
}


// Previous page
if (activityPrevPage) {
    activityPrevPage.addEventListener("click", () => {
        if (activityPage > 1) {
            activityPage--;
            loadActivityHistory();
        }
    });
}


// Next page
if (activityNextPage) {
    activityNextPage.addEventListener("click", () => {
        if (activityPage < activityTotalPages) {
            activityPage++;
            loadActivityHistory();
        }
    });
}
    
    // =====================================================
    // REFRESH VERIFICATION REQUESTS
    // =====================================================

    document.getElementById("refreshRequests")
        .addEventListener("click", () => {
            loadVerificationRequests();
            loadDashboardStats();
        });

    // =====================================================
    // LOGOUT
    // =====================================================

    document.getElementById("adminLogout")
        .addEventListener("click", () => {

            localStorage.removeItem("campusToken");
            localStorage.removeItem("campusUser");

            window.location.href = "login.html";
        });

    // INITIAL LOAD

loadDashboardStats();
loadVerificationRequests();
loadUsers();
loadColleges();
loadActivityHistory();

    // CLEAN UP PREVIEW WHEN PAGE IS CLOSED
    window.addEventListener("beforeunload", () => {

        if (currentObjectUrl) {
            URL.revokeObjectURL(currentObjectUrl);
        }
    });

});
