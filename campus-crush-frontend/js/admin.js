document.addEventListener("DOMContentLoaded", () => {

    const token = sessionStorage.getItem("campusToken");
    const storedUser = sessionStorage.getItem("campusUser");

    // AUTHENTICATION CHECK
    if (!token || !storedUser) {
        window.location.href = "login.html";
        return;
    }

    let user;

    try {
        user = JSON.parse(storedUser);
    } catch (error) {
        sessionStorage.clear();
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

    const requestsBody = document.getElementById(
        "verificationRequestsBody"
    );

    const messageBox = document.getElementById(
        "verificationMessage"
    );

    const idCardModal = document.getElementById("idCardModal");
    const idCardFrame = document.getElementById("idCardFrame");

    let currentObjectUrl = null;

    // API REQUEST HELPER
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

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.message || "Something went wrong."
            );
        }

        return data;
    }

    // LOAD DASHBOARD STATISTICS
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

    // LOAD PENDING VERIFICATION REQUESTS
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

                // VIEW ID CARD BUTTON
                const viewButton = document.createElement("button");

                viewButton.className = "view-id-btn";
                viewButton.textContent = "View ID";

                viewButton.addEventListener("click", () => {
                    viewCollegeIdCard(request.id);
                });

                actionCell.appendChild(viewButton);

                // APPROVE BUTTON
                const approveButton = document.createElement("button");

                approveButton.className = "approve-btn";
                approveButton.textContent = "Approve";

                approveButton.addEventListener("click", () => {
                    approveRequest(request.id);
                });

                actionCell.appendChild(approveButton);

                // REJECT BUTTON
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

            // Clean up previous preview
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
                {
                    method: "PATCH"
                }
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

    // REFRESH BUTTON
    document.getElementById("refreshRequests")
        .addEventListener("click", () => {
            loadVerificationRequests();
            loadDashboardStats();
        });

    // LOGOUT
    document.getElementById("adminLogout")
        .addEventListener("click", () => {

            sessionStorage.removeItem("campusToken");
            sessionStorage.removeItem("campusUser");

            window.location.href = "login.html";
        });

    // INITIAL LOAD
    loadDashboardStats();
    loadVerificationRequests();

    // CLEAN UP PREVIEW WHEN PAGE IS CLOSED
    window.addEventListener("beforeunload", () => {
        if (currentObjectUrl) {
            URL.revokeObjectURL(currentObjectUrl);
        }
    });

});