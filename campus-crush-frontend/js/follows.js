document.addEventListener("DOMContentLoaded", () => {
const token = sessionStorage.getItem("campusToken");

const modal = document.getElementById("followModal");
const modalTitle = document.getElementById("followModalTitle");
const followList = document.getElementById("followList");

const openFollowersBtn = document.getElementById("openFollowers");
const openFollowingBtn = document.getElementById("openFollowing");

const closeModalBtn = document.getElementById("closeFollowModal");
const followersTab = document.getElementById("followersTab");
const followingTab = document.getElementById("followingTab");

if (!modal || !followList) return;

let currentUserId = null;
let currentListType = "followers";
let followedUserIds = new Set();

async function apiRequest(url, options = {}) {
    const response = await fetch(`${API_BASE_URL}${url}`, {
        ...options,
        headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
            ...(options.headers || {})
        }
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Something went wrong.");
    }

    return data;
}

async function initializeFollows() {
    if (!token) return;

    try {
        const data = await apiRequest("/profile/me");
        currentUserId = data.profile.id;
    } catch (error) {
        console.error("Unable to load current user:", error);
    }
}

async function loadFollowedUserIds() {
    try {
        const data = await apiRequest(`/follows/${currentUserId}/following`);

        followedUserIds = new Set(
            (data.following || []).map(user => Number(user.id))
        );
    } catch (error) {
        console.error("Unable to load following list:", error);
    }
}

async function refreshFollowCounts() {
    try {
        const [followersData, followingData] = await Promise.all([
            apiRequest(`/follows/${currentUserId}/followers`),
            apiRequest(`/follows/${currentUserId}/following`)
        ]);

        const followersCount = (followersData.followers || []).length;
        const followingCount = (followingData.following || []).length;

        const followersElement = document.getElementById("profileFollowersCount");
        const followingElement = document.getElementById("profileFollowingCount");

        if (followersElement) {
            followersElement.textContent = followersCount;
        }

        if (followingElement) {
            followingElement.textContent = followingCount;
        }
    } catch (error) {
        console.error("Unable to refresh follow counts:", error);
    }
}

function getImageUrl(user) {
    const image = user.profile?.profileImage;

    if (image && typeof campusImageUrl === "function") {
        return campusImageUrl(image);
    }

    if (typeof campusAvatarDataUrl === "function") {
        return campusAvatarDataUrl(user.name || "Student");
    }

    return "";
}

function renderFollowList(users) {
    followList.innerHTML = "";

    if (!users.length) {
        const emptyMessage = document.createElement("p");
        emptyMessage.className = "follow-empty-message";
        emptyMessage.textContent =
            currentListType === "followers"
                ? "You don't have any followers yet."
                : "You aren't following anyone yet.";

        followList.appendChild(emptyMessage);
        return;
    }

    users.forEach(user => {
        const userId = Number(user.id);

        const row = document.createElement("div");
        row.className = "follow-user-row";

        const userInfo = document.createElement("div");
        userInfo.className = "follow-user-info";

        const avatar = document.createElement("img");
        avatar.className = "follow-user-avatar";
        avatar.src = getImageUrl(user);
        avatar.onerror = () => {
    avatar.onerror = null;
    avatar.src = campusAvatarDataUrl(user.name || "Student");
};
        avatar.alt = user.name || "Student";

        const details = document.createElement("div");
        details.className = "follow-user-details";

        const name = document.createElement("strong");
        name.textContent = user.name || "Student";

        const college = document.createElement("span");
        college.textContent = user.college?.name || "";

        details.append(name, college);
        userInfo.append(avatar, details);

        userInfo.addEventListener("click", () => {
            if (typeof window.openPublicProfile === "function") {
                window.openPublicProfile(userId);
                closeModal();
            }
        });

        const actionButton = document.createElement("button");
        actionButton.type = "button";
        actionButton.className = "follow-action-btn";

        if (userId === currentUserId) {
            actionButton.hidden = true;
        } else {
            updateFollowButton(actionButton, userId);

            actionButton.addEventListener("click", async () => {
                await toggleFollow(userId, actionButton);
            });
        }

        row.append(userInfo, actionButton);
        followList.appendChild(row);
    });
}

function updateFollowButton(button, userId) {
    const isFollowing = followedUserIds.has(Number(userId));

    button.textContent = isFollowing ? "Following" : "Follow";
    button.classList.toggle("following", isFollowing);
}

async function toggleFollow(userId, button) {
    button.disabled = true;

    try {
        const data = await apiRequest(`/follows/${userId}/toggle`, {
            method: "POST"
        });

        if (data.following) {
            followedUserIds.add(Number(userId));
        } else {
            followedUserIds.delete(Number(userId));
        }

        updateFollowButton(button, userId);
        await refreshFollowCounts();

        if (
            currentListType === "following" &&
            !data.following
        ) {
            await loadList("following");
        }
    } catch (error) {
        console.error("Follow action failed:", error);
        alert(error.message || "Unable to update follow status.");
    } finally {
        button.disabled = false;
    }
}

async function loadList(type) {
    if (!currentUserId) return;

    currentListType = type;

    modalTitle.textContent =
        type === "followers" ? "Followers" : "Following";

    followersTab.classList.toggle("active", type === "followers");
    followingTab.classList.toggle("active", type === "following");

    followList.innerHTML = "<p>Loading...</p>";

    try {
        await loadFollowedUserIds();

        const data = await apiRequest(
            `/follows/${currentUserId}/${type}`
        );

        const users =
            type === "followers"
                ? data.followers || []
                : data.following || [];

        renderFollowList(users);
    } catch (error) {
        console.error("Unable to load follow list:", error);
        followList.innerHTML =
            "<p class='follow-error-message'>Unable to load this list. Please try again.</p>";
    }
}

async function openModal(type) {
    if (!currentUserId) {
        await initializeFollows();
    }

    if (!currentUserId) {
        alert("Please log in to view this list.");
        return;
    }

    modal.classList.add("active");
    document.body.classList.add("follow-modal-open");

    await loadList(type);
}

function closeModal() {
    modal.classList.remove("active");
    document.body.classList.remove("follow-modal-open");
}

openFollowersBtn?.addEventListener("click", () => {
    openModal("followers");
});

openFollowingBtn?.addEventListener("click", () => {
    openModal("following");
});

followersTab?.addEventListener("click", () => {
    loadList("followers");
});

followingTab?.addEventListener("click", () => {
    loadList("following");
});

closeModalBtn?.addEventListener("click", closeModal);

modal.addEventListener("click", event => {
    if (event.target === modal) {
        closeModal();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && modal.classList.contains("active")) {
        closeModal();
    }
});

initializeFollows();

});
