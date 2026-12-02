document.addEventListener("DOMContentLoaded", () => {

    const societyToken = sessionStorage.getItem("campusToken");

    // Society elements
    const societiesGrid = document.getElementById("societiesGrid");
    const societiesEmptyState = document.getElementById("societiesEmptyState");

    // Modal elements
    const createSocietyBtn = document.getElementById("createSocietyBtn");
    const createSocietyModal = document.getElementById("createSocietyModal");
    const closeSocietyModal = document.getElementById("closeSocietyModal");
    const createSocietyForm = document.getElementById("createSocietyForm");

    // Load societies
    async function loadSocieties() {

        try {
            const response = await fetch(`${API_BASE_URL}/societies`, {
                headers: {
                    Authorization: `Bearer ${societyToken}`
                }
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.message || "Unable to load societies.");
            }

            renderSocieties(data.societies);

        } catch (error) {
            console.error("Load societies error:", error);

            if (societiesGrid) {
                societiesGrid.textContent = "Unable to load societies.";
            }
        }
    }

    // Render society cards
    function renderSocieties(societies) {

        if (!societiesGrid) return;

        societiesGrid.innerHTML = "";

        if (!societies || societies.length === 0) {
            if (societiesEmptyState) {
                societiesEmptyState.style.display = "block";
            }
            return;
        }

        if (societiesEmptyState) {
            societiesEmptyState.style.display = "none";
        }

        societies.forEach(society => {

            const card = document.createElement("div");
            card.className = "society-card";

            const logoContainer = document.createElement("div");
            logoContainer.className = "society-logo";

            if (society.logo) {

                const logo = document.createElement("img");

                logo.src = society.logo.startsWith("http")
                    ? society.logo
                    : `https://campuslife-g35b.onrender.com/${society.logo.replace(/^\/+/, "")}`;

                logo.alt = `${society.name} logo`;

                logo.onerror = () => {
                    logoContainer.innerHTML = '<i data-lucide="users"></i>';
                    if (window.lucide) lucide.createIcons();
                };

                logoContainer.appendChild(logo);

            } else {
                logoContainer.innerHTML = '<i data-lucide="users"></i>';
            }

            const heading = document.createElement("h3");
            heading.textContent = society.name;

            const description = document.createElement("p");
            description.textContent = society.description;

            const category = document.createElement("span");
            category.className = "society-card-category";
            category.textContent = society.category;

            const creator = document.createElement("p");
            creator.textContent =
                `Created by: ${society.creator?.name || "Unknown"}`;

            const members = document.createElement("p");
            members.textContent =
                `${society._count?.memberships || 0} approved members`;

                // Join request button
const joinButton = document.createElement("button");
joinButton.className = "join-society-btn";

const membershipStatus = society.memberships?.[0]?.status;

if (membershipStatus === "APPROVED") {
    joinButton.textContent = "Joined";
    joinButton.disabled = true;

} else if (membershipStatus === "PENDING") {
    joinButton.textContent = "Request Pending";
    joinButton.disabled = true;

} else {
    joinButton.textContent =
        membershipStatus === "REJECTED" ? "Request Again" : "Request to Join";

    joinButton.addEventListener("click", async () => {
        try {
            joinButton.disabled = true;
            joinButton.textContent = "Sending...";

            const response = await fetch(
                `${API_BASE_URL}/societies/${society.id}/join`,
                {
                    method: "POST",
                    headers: {
                        "Authorization": `Bearer ${societyToken}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.message || "Unable to send request.");
            }

            alert("Join request sent successfully!");

            await loadSocieties();

        } catch (error) {
            alert(error.message);
            joinButton.disabled = false;
            joinButton.textContent = "Request to Join";
        }
    });
}

            card.append(
                logoContainer,
                heading,
                description,
                category,
                creator,
                members,
                joinButton
            );

            societiesGrid.appendChild(card);
        });

        if (window.lucide) lucide.createIcons();
    }

    // Open modal
    if (createSocietyBtn && createSocietyModal) {
        createSocietyBtn.addEventListener("click", () => {
            createSocietyModal.classList.add("active");
        });
    }

    // Close modal
    if (closeSocietyModal && createSocietyModal) {
        closeSocietyModal.addEventListener("click", () => {
            createSocietyModal.classList.remove("active");
        });

        createSocietyModal.addEventListener("click", event => {
            if (event.target === createSocietyModal) {
                createSocietyModal.classList.remove("active");
            }
        });
    }

    // Create society
    if (createSocietyForm) {

        createSocietyForm.addEventListener("submit", async event => {

            event.preventDefault();

            const submitButton = createSocietyForm.querySelector(
                ".submit-society-btn"
            );

            const name = document.getElementById("societyName").value.trim();
            const description = document.getElementById("societyDescription").value.trim();
            const category = document.getElementById("societyCategory").value;

            try {

                submitButton.disabled = true;
                submitButton.textContent = "Creating...";

                const response = await fetch(`${API_BASE_URL}/societies`, {
                    method: "POST",
                    headers: {
                        "Authorization": `Bearer ${societyToken}`,
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        name,
                        description,
                        category
                    })
                });

                const data = await response.json();

                if (!response.ok || !data.success) {
                    throw new Error(data.message || "Unable to create society.");
                }

                alert("Society created successfully!");

                createSocietyForm.reset();
                createSocietyModal.classList.remove("active");

                await loadSocieties();

            } catch (error) {

                console.error("Create society error:", error);
                alert(error.message);

            } finally {

                submitButton.disabled = false;
                submitButton.textContent = "Create Society";

            }

        });
    }

    // Initial load
    // Load societies managed by the logged-in President
async function loadManagedSocieties() {
    const manageList = document.getElementById("manageSocietiesList");
    const manageEmpty = document.getElementById("manageSocietiesEmptyState");

    if (!manageList) return;

    manageList.innerHTML = "Loading societies...";
    if (manageEmpty) manageEmpty.style.display = "none";

    try {
        const response = await fetch(`${API_BASE_URL}/societies/my`, {
            headers: {
                Authorization: `Bearer ${societyToken}`
            }
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
            throw new Error(data.message || "Unable to load your societies.");
        }

        const managedSocieties = data.memberships.filter(
            membership =>
                membership.status === "APPROVED" &&
                membership.role === "PRESIDENT"
        );

        manageList.innerHTML = "";

        if (managedSocieties.length === 0) {
            if (manageEmpty) manageEmpty.style.display = "block";
            return;
        }

        managedSocieties.forEach(membership => {
            const societyCard = document.createElement("div");
            societyCard.className = "manage-society-card";

            const title = document.createElement("h3");
            title.textContent = membership.society.name;

            const requestsContainer = document.createElement("div");
            requestsContainer.className = "society-pending-requests";
            requestsContainer.textContent = "Loading requests...";

            const membersHeading = document.createElement("h4");
membersHeading.textContent = "Approved Members";

const membersContainer = document.createElement("div");
membersContainer.className = "society-members-list";
membersContainer.textContent = "Loading members...";

const teamsHeading = document.createElement("h4");
teamsHeading.textContent = "Society Teams";

const teamsContainer = document.createElement("div");
teamsContainer.className = "society-teams-list";
teamsContainer.textContent = "Loading teams...";

const createTeamForm = document.createElement("form");
createTeamForm.className = "create-society-team-form";

const teamNameInput = document.createElement("input");
teamNameInput.type = "text";
teamNameInput.placeholder = "Enter team name";
teamNameInput.required = true;
teamNameInput.minLength = 2;
teamNameInput.maxLength = 100;

const teamLeaderSelect = document.createElement("select");
teamLeaderSelect.required = true;

const leaderPlaceholder = document.createElement("option");
leaderPlaceholder.value = "";
leaderPlaceholder.textContent = "Select Core Team Leader";
leaderPlaceholder.disabled = true;
leaderPlaceholder.selected = true;

teamLeaderSelect.appendChild(leaderPlaceholder);

const createTeamButton = document.createElement("button");
createTeamButton.type = "submit";
createTeamButton.textContent = "Create Team";

createTeamForm.append(
    teamNameInput,
    teamLeaderSelect,
    createTeamButton
);

            societyCard.append(
    title,
    requestsContainer,
    membersHeading,
    membersContainer,
    teamsHeading,
    teamsContainer,
    createTeamForm
);

manageList.appendChild(societyCard);

const societyId = membership.society.id;

loadSocietyRequests(societyId, requestsContainer);
loadSocietyMembers(societyId, membersContainer);
loadSocietyTeams(societyId, teamsContainer, true);

// Load approved Core Team members into leader dropdown
async function loadTeamLeaders() {
    try {
        const response = await fetch(
            `${API_BASE_URL}/societies/${societyId}/members`,
            {
                headers: {
                    Authorization: `Bearer ${societyToken}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
            throw new Error(data.message || "Unable to load Core Team members.");
        }

        const coreTeamMembers = data.members.filter(
            member => member.role === "CORE_TEAM"
        );

        coreTeamMembers.forEach(member => {
            const option = document.createElement("option");
            option.value = member.user.id;
            option.textContent = member.user.name;
            teamLeaderSelect.appendChild(option);
        });

        if (coreTeamMembers.length === 0) {
            leaderPlaceholder.textContent = "No Core Team members available";
        }

    } catch (error) {
        console.error("Load team leaders error:", error);
        leaderPlaceholder.textContent = "Unable to load leaders";
    }
}

loadTeamLeaders();

        createTeamForm.addEventListener("submit", async event => {
    event.preventDefault();

    const name = teamNameInput.value.trim();
    const leaderId = Number(teamLeaderSelect.value);

    if (!name || !leaderId) {
        alert("Enter a team name and select a team leader.");
        return;
    }

    try {
        createTeamButton.disabled = true;
        createTeamButton.textContent = "Creating...";

        const response = await fetch(
            `${API_BASE_URL}/societies/${societyId}/teams`,
            {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${societyToken}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ name, leaderId })
            }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
            throw new Error(data.message || "Unable to create team.");
        }

        alert("Team created successfully!");

        createTeamForm.reset();
        await loadSocietyTeams(societyId, teamsContainer, true);

    } catch (error) {
        console.error("Create team error:", error);
        alert(error.message);

    } finally {
        createTeamButton.disabled = false;
        createTeamButton.textContent = "Create Team";
    }
});

        });

    } catch (error) {
        console.error("Manage societies error:", error);
        manageList.textContent = error.message;
    }
}

// Load approved members of a society
async function loadSocietyMembers(societyId, container) {
    container.innerHTML = "Loading members...";

    try {
        const response = await fetch(
            `${API_BASE_URL}/societies/${societyId}/members`,
            {
                headers: {
                    Authorization: `Bearer ${societyToken}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
            throw new Error(data.message || "Unable to load society members.");
        }

        container.innerHTML = "";

        if (!data.members || data.members.length === 0) {
            container.textContent = "No approved members yet.";
            return;
        }

        data.members.forEach(member => {
            const memberCard = document.createElement("div");
            memberCard.className = "society-member-card";

            const name = document.createElement("h4");
            name.textContent = member.user.name;

            const email = document.createElement("p");
            email.textContent = member.user.email;

            const role = document.createElement("span");
            role.className = "society-member-role";
            role.textContent = member.role.replaceAll("_", " ");

            memberCard.append(name, email, role);

// Role selector
const roleSelect = document.createElement("select");
roleSelect.className = "society-role-select";

const availableRoles = [
    "VICE_PRESIDENT",
    "SECRETARY",
    "TREASURER",
    "EVENT_COORDINATOR",
    "CORE_TEAM",
    "MEMBER"
];

availableRoles.forEach(availableRole => {
    const option = document.createElement("option");
    option.value = availableRole;
    option.textContent = availableRole.replaceAll("_", " ");
    roleSelect.appendChild(option);
});

roleSelect.value = availableRoles.includes(member.role)
    ? member.role
    : "MEMBER";

// Do not allow changing the President's role
roleSelect.disabled = member.role === "PRESIDENT";

const updateRoleButton = document.createElement("button");
updateRoleButton.type = "button";
updateRoleButton.className = "update-society-role-btn";
updateRoleButton.textContent = "Update Role";
updateRoleButton.disabled = roleSelect.disabled;

updateRoleButton.addEventListener("click", async () => {
    try {
        updateRoleButton.disabled = true;
        updateRoleButton.textContent = "Updating...";

        const response = await fetch(
            `${API_BASE_URL}/societies/${societyId}/members/${member.id}/role`,
            {
                method: "PATCH",
                headers: {
                    Authorization: `Bearer ${societyToken}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    role: roleSelect.value
                })
            }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
            throw new Error(data.message || "Unable to update member role.");
        }

        alert("Member role updated successfully!");
        await loadSocietyMembers(societyId, container);

    } catch (error) {
        alert(error.message);
        updateRoleButton.disabled = false;
        updateRoleButton.textContent = "Update Role";
    }
});

memberCard.append(roleSelect, updateRoleButton);

// Remove member button
const removeButton = document.createElement("button");
removeButton.type = "button";
removeButton.className = "remove-society-member-btn";
removeButton.textContent = "Remove";

// President cannot be removed
removeButton.disabled = member.role === "PRESIDENT";

removeButton.addEventListener("click", async () => {
    const confirmed = confirm(
        `Are you sure you want to remove ${member.user.name} from this society?`
    );

    if (!confirmed) return;

    try {
        removeButton.disabled = true;
        removeButton.textContent = "Removing...";

        const response = await fetch(
            `${API_BASE_URL}/societies/${societyId}/members/${member.id}`,
            {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${societyToken}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
            throw new Error(data.message || "Unable to remove member.");
        }

        alert("Member removed successfully!");

        await loadSocietyMembers(societyId, container);
        await loadSocieties();

    } catch (error) {
        alert(error.message);
        removeButton.disabled = false;
        removeButton.textContent = "Remove";
    }
});

memberCard.append(removeButton);
container.appendChild(memberCard);
        });

    } catch (error) {
        console.error("Load society members error:", error);
        container.textContent = error.message;
    }
}


// Load teams belonging to a society
// Load teams belonging to a society
async function loadSocietyTeams(societyId, container, canManage = false) {
    container.textContent = "Loading teams...";

    try {
        const headers = {
            Authorization: `Bearer ${societyToken}`
        };

        // Fetch teams
        const teamsResponse = await fetch(
            `${API_BASE_URL}/societies/${societyId}/teams`,
            { headers }
        );

        const teamsData = await teamsResponse.json();

        if (!teamsResponse.ok || !teamsData.success) {
            throw new Error(teamsData.message || "Unable to load teams.");
        }

        // Fetch approved members only when President is managing teams
        let approvedMembers = [];

        if (canManage) {
            const membersResponse = await fetch(
                `${API_BASE_URL}/societies/${societyId}/members`,
                { headers }
            );

            const membersData = await membersResponse.json();

            if (!membersResponse.ok || !membersData.success) {
                throw new Error(membersData.message || "Unable to load members.");
            }

            approvedMembers = membersData.members || [];
        }

        container.innerHTML = "";

        if (!teamsData.teams || teamsData.teams.length === 0) {
            container.textContent = "No teams created yet.";
            return;
        }

        teamsData.teams.forEach(team => {
            const teamCard = document.createElement("div");
            teamCard.className = "society-team-card";

            const teamName = document.createElement("h4");
            teamName.textContent = team.name;

            const leader = document.createElement("p");
            leader.textContent =
                `Team Leader: ${team.leader?.name || "Unknown"}`;

            const membersHeading = document.createElement("h5");
            membersHeading.textContent = "Team Members";

            const membersList = document.createElement("div");
            membersList.className = "team-assigned-members";

            // Display currently assigned members
            const assignedMembers = team.members || [];

            if (assignedMembers.length === 0) {
                membersList.textContent = "No members assigned yet.";
            } else {
                assignedMembers.forEach(assignment => {
                    const member = assignment.user;

                    if (!member) return;

                    const memberRow = document.createElement("div");
                    memberRow.className = "team-member-row";

                    const memberName = document.createElement("span");
                    memberName.textContent = member.name;

                    memberRow.appendChild(memberName);

                    // President can remove members from individual teams
                    if (canManage) {
                        const removeButton = document.createElement("button");
                        removeButton.type = "button";
                        removeButton.textContent = "Remove";
                        removeButton.className = "remove-team-member-btn";

                        removeButton.addEventListener("click", async () => {
                            const confirmed = confirm(
                                `Remove ${member.name} from ${team.name}?`
                            );

                            if (!confirmed) return;

                            try {
                                removeButton.disabled = true;
                                removeButton.textContent = "Removing...";

                                const response = await fetch(
                                    `${API_BASE_URL}/societies/${societyId}/teams/${team.id}/members/${member.id}`,
                                    {
                                        method: "DELETE",
                                        headers
                                    }
                                );

                                const data = await response.json();

                                if (!response.ok || !data.success) {
                                    throw new Error(
                                        data.message || "Unable to remove member."
                                    );
                                }

                                await loadSocietyTeams(
                                    societyId,
                                    container,
                                    true
                                );

                            } catch (error) {
                                alert(error.message);
                                removeButton.disabled = false;
                                removeButton.textContent = "Remove";
                            }
                        });

                        memberRow.appendChild(removeButton);
                    }

                    membersList.appendChild(memberRow);
                });
            }

            teamCard.append(
                teamName,
                leader,
                membersHeading,
                membersList
            );

            // President-only allocation controls
            if (canManage) {
                const allocationForm = document.createElement("div");
                allocationForm.className = "team-allocation-form";

                const allocationHeading = document.createElement("h5");
                allocationHeading.textContent = "Assign Members";

                const memberSelect = document.createElement("select");
                memberSelect.multiple = true;
                memberSelect.className = "team-member-select";

                memberSelect.size = Math.min(
                    Math.max(approvedMembers.length, 3),
                    6
                );

                approvedMembers.forEach(member => {
                    const option = document.createElement("option");

                    option.value = member.user.id;
                    option.textContent =
                        `${member.user.name} (${member.role.replaceAll("_", " ")})`;

                    // Prevent duplicate assignments to this team
                    const alreadyAssigned = assignedMembers.some(
                        assignment =>
                            Number(assignment.user?.id) === Number(member.user.id)
                    );

                    option.disabled = alreadyAssigned;

                    if (alreadyAssigned) {
                        option.textContent += " - Already Assigned";
                    }

                    memberSelect.appendChild(option);
                });

                const assignButton = document.createElement("button");
                assignButton.type = "button";
                assignButton.textContent = "Assign Selected Members";
                assignButton.className = "assign-team-members-btn";

                assignButton.addEventListener("click", async () => {
                    const memberIds = Array.from(memberSelect.selectedOptions)
                        .map(option => Number(option.value));

                    if (memberIds.length === 0) {
                        alert("Select at least one member.");
                        return;
                    }

                    try {
                        assignButton.disabled = true;
                        assignButton.textContent = "Assigning...";

                        const response = await fetch(
                            `${API_BASE_URL}/societies/${societyId}/teams/${team.id}/members`,
                            {
                                method: "POST",
                                headers: {
                                    ...headers,
                                    "Content-Type": "application/json"
                                },
                                body: JSON.stringify({ memberIds })
                            }
                        );

                        const data = await response.json();

                        if (!response.ok || !data.success) {
                            throw new Error(
                                data.message || "Unable to assign members."
                            );
                        }

                        await loadSocietyTeams(
                            societyId,
                            container,
                            true
                        );

                    } catch (error) {
                        alert(error.message);
                        assignButton.disabled = false;
                        assignButton.textContent = "Assign Selected Members";
                    }
                });

                allocationForm.append(
                    allocationHeading,
                    memberSelect,
                    assignButton
                );

                teamCard.appendChild(allocationForm);
            }

            // Existing team chat button
            if (team.canAccessChat) {
                const chatButton = document.createElement("button");

                chatButton.type = "button";
                chatButton.className = "open-team-chat-btn";
                chatButton.textContent = "Open Team Chat";

                chatButton.addEventListener("click", () => {
                    window.showAppPage("chat");

                    if (window.Chat) {
                        window.Chat.openTeamConversation(
                            societyId,
                            team.id,
                            team.name
                        );
                    }
                });

                teamCard.appendChild(chatButton);
            }

            container.appendChild(teamCard);
        });

    } catch (error) {
        console.error("Load society teams error:", error);
        container.textContent = error.message;
    }
}

// Load pending requests for one society
async function loadSocietyRequests(societyId, container) {
    try {
        const response = await fetch(
            `${API_BASE_URL}/societies/${societyId}/requests`,
            {
                headers: {
                    Authorization: `Bearer ${societyToken}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
            throw new Error(data.message || "Unable to load requests.");
        }

        container.innerHTML = "";

        if (data.requests.length === 0) {
            container.textContent = "No pending join requests.";
            return;
        }

        data.requests.forEach(request => {
            const requestCard = document.createElement("div");
            requestCard.className = "society-request-card";

            const studentName = document.createElement("h4");
            studentName.textContent = request.user.name;

            const studentEmail = document.createElement("p");
            studentEmail.textContent = request.user.email;

            const approveButton = document.createElement("button");
            approveButton.textContent = "Approve";
            approveButton.addEventListener("click", () => {
                respondToJoinRequest(societyId, request.id, "APPROVED", container);
            });

            const rejectButton = document.createElement("button");
            rejectButton.textContent = "Reject";
            rejectButton.addEventListener("click", () => {
                respondToJoinRequest(societyId, request.id, "REJECTED", container);
            });

            requestCard.append(
                studentName,
                studentEmail,
                approveButton,
                rejectButton
            );

            container.appendChild(requestCard);
        });

    } catch (error) {
        console.error("Load society requests error:", error);
        container.textContent = error.message;
    }
}

// Approve or reject a request
async function respondToJoinRequest(societyId, membershipId, action, container) {
    try {
        const response = await fetch(
            `${API_BASE_URL}/societies/${societyId}/requests/${membershipId}`,
            {
                method: "PATCH",
                headers: {
                    Authorization: `Bearer ${societyToken}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ action })
            }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
            throw new Error(data.message || "Unable to process request.");
        }

        alert(data.message);
        await loadSocietyRequests(societyId, container);
        await loadSocieties();

    } catch (error) {
        alert(error.message);
    }
}

// Load societies joined by the logged-in user
async function loadMySocieties() {
    const mySocietiesGrid = document.getElementById("mySocietiesGrid");
    const mySocietiesEmptyState = document.getElementById("mySocietiesEmptyState");

    if (!mySocietiesGrid) return;

    mySocietiesGrid.innerHTML = "Loading your societies...";

    if (mySocietiesEmptyState) {
        mySocietiesEmptyState.style.display = "none";
    }

    try {
        const response = await fetch(`${API_BASE_URL}/societies/my`, {
            headers: {
                Authorization: `Bearer ${societyToken}`
            }
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
            throw new Error(data.message || "Unable to load your societies.");
        }

        const joinedSocieties = data.memberships.filter(
            membership => membership.status === "APPROVED"
        );

        mySocietiesGrid.innerHTML = "";

        if (joinedSocieties.length === 0) {
            if (mySocietiesEmptyState) {
                mySocietiesEmptyState.style.display = "block";
            }
            return;
        }

        joinedSocieties.forEach(membership => {
            const society = membership.society;

            const card = document.createElement("div");
            card.className = "society-card";

            const title = document.createElement("h3");
            title.textContent = society.name;

            const description = document.createElement("p");
            description.textContent = society.description || "No description available.";

            const category = document.createElement("span");
            category.className = "society-card-category";
            category.textContent = society.category;

            const role = document.createElement("span");
            role.className = "society-role-badge";
            role.textContent = membership.role.replaceAll("_", " ");

            const chatButton = document.createElement("button");
            chatButton.type = "button";
            chatButton.className = "open-society-chat-btn";
            chatButton.textContent = "Open Leadership Chat";

            chatButton.addEventListener("click", () => {
    window.showAppPage("chat");

    if (window.Chat) {
        window.Chat.openSocietyConversation(society.id);
    } else {
        console.error("Chat module is not available.");
    }
});

            const teamsHeading = document.createElement("h4");
teamsHeading.textContent = "Society Teams";

const teamsContainer = document.createElement("div");
teamsContainer.className = "society-teams-list";
teamsContainer.textContent = "Loading teams...";

card.append(
    title,
    description,
    category,
    role,
    chatButton,
    teamsHeading,
    teamsContainer
);

loadSocietyTeams(society.id, teamsContainer);
            mySocietiesGrid.appendChild(card);
        });

    } catch (error) {
        console.error("My societies error:", error);
        mySocietiesGrid.textContent = error.message;
    }
}

// Load the user's society join requests and their statuses
async function loadMySocietyRequests() {
const requestsList = document.getElementById("mySocietyRequestsList");
const requestsEmptyState = document.getElementById("mySocietyRequestsEmptyState");

if (!requestsList) return;

requestsList.innerHTML = "Loading your requests...";

if (requestsEmptyState) {
    requestsEmptyState.style.display = "none";
}

try {
    const response = await fetch(`${API_BASE_URL}/societies/my`, {
        headers: {
            Authorization: `Bearer ${societyToken}`
        }
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to load your requests.");
    }

    const requests = data.memberships.filter(
        membership => ["PENDING", "APPROVED", "REJECTED"].includes(membership.status)
    );

    requestsList.innerHTML = "";

    if (requests.length === 0) {
        if (requestsEmptyState) {
            requestsEmptyState.style.display = "block";
        }
        return;
    }

    requests.forEach(membership => {
        const society = membership.society;

        const card = document.createElement("div");
        card.className = "society-request-card";

        const name = document.createElement("h4");
        name.textContent = society.name;

        const category = document.createElement("p");
        category.textContent = society.category;

        const status = document.createElement("span");
        status.className = `society-request-status ${membership.status.toLowerCase()}`;
        status.textContent = membership.status;

        card.append(name, category, status);
        requestsList.appendChild(card);
    });

} catch (error) {
    console.error("My society requests error:", error);
    requestsList.textContent = error.message;
}

}


// Society tab navigation
const societyTabSections = {
    "explore": "exploreSocietiesSection",
    "my-societies": "mySocietiesSection",
    "my-requests": "mySocietyRequestsSection",
    "manage": "manageSocietiesSection"
};

document.querySelectorAll(".society-tab").forEach(tab => {
    tab.addEventListener("click", () => {
        document.querySelectorAll(".society-tab").forEach(button => {
            button.classList.remove("active");
        });

        tab.classList.add("active");

        document.querySelectorAll(".society-section").forEach(section => {
            section.style.display = "none";
        });

        const sectionId = societyTabSections[tab.dataset.tab];
        const targetSection = document.getElementById(sectionId);

        if (targetSection) {
            targetSection.style.display = "block";
        }

        if (tab.dataset.tab === "manage") {
            loadManagedSocieties();
        }

        if (tab.dataset.tab === "my-societies") {
            loadMySocieties();
        }

        if (tab.dataset.tab === "my-requests") {
            loadMySocietyRequests();
        }
    });
});

// Initial load
loadSocieties();

});
