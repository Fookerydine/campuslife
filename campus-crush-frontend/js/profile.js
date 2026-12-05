document.addEventListener("DOMContentLoaded", () => {

    const profilePage = document.getElementById("profilePage");
    // PUBLIC PROFILE ELEMENTS
const publicProfilePage = document.getElementById("publicProfilePage");
const publicProfileName = document.getElementById("publicProfileName");
const publicProfileBio = document.getElementById("publicProfileBio");
const publicProfileCollege = document.getElementById("publicProfileCollege");
const publicProfileAvatar = document.getElementById("publicProfileAvatar");
const publicProfileCover = document.getElementById("publicProfileCover");
const publicProfileInterests = document.getElementById("publicProfileInterests");
const publicProfilePostsGrid = document.getElementById("publicProfilePostsGrid");
const publicFollowButton = document.getElementById("publicFollowButton");
const publicConnectionButton = document.getElementById("publicConnectionButton");
const publicMessageButton = document.getElementById("publicMessageButton");

let previousPage = "home";
let currentPublicUserId = null;
let currentPublicUser = null;

    const homePage = document.getElementById("pageContent");
    const explorePage = document.getElementById("explorePage");
    const savedPage = document.getElementById("savedPage");

    const profileName = document.getElementById("profileName");
    const profileUsername = document.querySelector(".profile-username");
    const profileBio = document.getElementById("profileBio");
    const profileCollege = document.getElementById("profileCollege");
    const profileInterestsList = document.getElementById("profileInterestsList");

    const profilePostsGrid = document.getElementById("profilePostsGrid");
    const profileEmptyState = document.getElementById("profileEmptyState");

    const profileCover = document.getElementById("profileCover");
const editCoverBtn = document.getElementById("editCoverBtn");
const coverInput = document.getElementById("coverInput");

    const editModal = document.getElementById("editProfileModal");
    // Keep the edit modal outside page containers
if (editModal && editModal.parentElement !== document.body) {
    document.body.appendChild(editModal);
}
    const editProfileForm = document.getElementById("editProfileForm");

    let profile = {
    id: null,
    name: "",
    email: "",
    bio: "",
    course: "",
    graduationYear: null,
    college: "",
    interests: [],
    profileImage: null,
    coverImage: null
};

    function showProfilePage() {
        window.showAppPage("profile");
        renderProfilePosts();
    }


    // OPEN ANOTHER USER'S PUBLIC PROFILE
window.openPublicProfile = async function (userId) {
    const token = sessionStorage.getItem("campusToken");

    if (!token) {
        alert("Please log in again.");
        return;
    }

    if (!userId || Number(userId) === Number(profile.id)) {
        showProfilePage();
        return;
    }

    // Remember the currently visible page
    const pages = [
        "pageContent",
        "matchingPage",
        "explorePage",
        "savedPage",
        "profilePage",
        "campusPage",
        "chatPage"
    ];

    const visiblePage = pages.find(id => {
        const element = document.getElementById(id);
        return element && element.style.display !== "none";
    });

    previousPage = visiblePage || "pageContent";
    currentPublicUserId = Number(userId);

    try {
        const response = await fetch(
            `${API_BASE_URL}/profile/${userId}`,
            {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to load profile.");
        }

        const user = data.profile;

        currentPublicUser = user;

        console.log("Public profile API response:", data);
console.log("Public profile user:", user);

        publicProfileName.textContent = user.name || "Student";
        publicProfileBio.textContent =
            user.details?.bio || "No bio added yet.";

        publicProfileCollege.textContent =
            user.college || "College not added";

        publicProfileAvatar.src = user.details?.profileImage
    ? campusImageUrl(user.details.profileImage)
    : campusAvatarDataUrl(user.name);

publicProfileAvatar.onerror = () => {
    publicProfileAvatar.src = campusAvatarDataUrl(user.name);
};

        publicProfileCover.style.backgroundImage =
    user.details?.coverImage
        ? `url("${campusImageUrl(user.details.coverImage)}")`
        : "none";

publicProfileCover.style.backgroundColor = "#E9E6FF";
publicProfileCover.style.backgroundSize = "cover";
publicProfileCover.style.backgroundPosition = "center";

        publicProfileInterests.innerHTML = "";

        (user.interests || []).forEach(interest => {
            const tag = document.createElement("span");
            tag.className = "profile-interest-tag";
            tag.textContent = interest.name;
            publicProfileInterests.appendChild(tag);
        });

        document.getElementById("publicProfilePostCount").textContent =
            user.postCount || 0;

        document.getElementById("publicProfileFollowersCount").textContent =
            user.followersCount || 0;

        document.getElementById("publicProfileFollowingCount").textContent =
            user.followingCount || 0;

        publicFollowButton.textContent =
    user.isFollowing ? "Following" : "Follow";

publicFollowButton.classList.toggle(
    "following",
    Boolean(user.isFollowing)
);

        publicFollowButton.style.display =
            user.isOwnProfile ? "none" : "block";

        window.showAppPage("publicProfile");

        await loadPublicProfilePosts(userId);

    } catch (error) {
        console.error("Public profile loading error:", error);
        alert(error.message || "Unable to load this profile.");
    }
};


// CREATE IMAGE OR VIDEO FOR PROFILE POST
function createProfilePostMedia(post) {
    const mediaUrl = post.image.startsWith("http")
        ? post.image
        : `https://campuslife-g35b.onrender.com${post.image}`;

    if (post.mediaType === "VIDEO") {
        const video = document.createElement("video");

        video.src = mediaUrl;
        video.className = "profile-post-video";
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        video.preload = "metadata";

        return video;
    }

    const image = document.createElement("img");

    image.src = mediaUrl;
    image.alt = "User post";
    image.loading = "lazy";

    return image;
}

// LOAD POSTS ON A PUBLIC PROFILE
async function loadPublicProfilePosts(userId) {
    const token = sessionStorage.getItem("campusToken");

    if (!token) return;

    publicProfilePostsGrid.innerHTML = "<p>Loading posts...</p>";

    try {
        const response = await fetch(
            `${API_BASE_URL}/posts/user/${userId}`,
            {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to load posts.");
        }

        const posts = data.posts || [];

        publicProfilePostsGrid.innerHTML = "";

        if (posts.length === 0) {
            publicProfilePostsGrid.innerHTML =
                '<p class="interests-empty">No posts yet.</p>';
            return;
        }

        posts.forEach(post => {
            const card = document.createElement("div");
            card.className = "profile-post-card";

            const media = createProfilePostMedia(post);

card.appendChild(media);

            card.addEventListener("click", () => {
                if (window.openCampusPostDetails) {
                    window.openCampusPostDetails(post.id);
                }
            });

            publicProfilePostsGrid.appendChild(card);
        });

    } catch (error) {
        console.error("Public profile posts error:", error);

        publicProfilePostsGrid.innerHTML =
            '<p class="interests-empty">Unable to load posts.</p>';
    }
}

// FOLLOW / UNFOLLOW FROM PUBLIC PROFILE
// FOLLOW / UNFOLLOW FROM PUBLIC PROFILE

publicFollowButton.addEventListener("click", async () => {
    const token = sessionStorage.getItem("campusToken");

    if (!token || !currentPublicUserId) {
        alert("Please log in again.");
        return;
    }

    publicFollowButton.disabled = true;

    try {
        const response = await fetch(
            `${API_BASE_URL}/follows/${currentPublicUserId}/toggle`,
            {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to update follow status.");
        }

        publicFollowButton.textContent =
            data.following ? "Following" : "Follow";

        publicFollowButton.classList.toggle(
            "following",
            Boolean(data.following)
        );

        const followersCount = document.getElementById(
            "publicProfileFollowersCount"
        );

        const currentCount = Number(followersCount.textContent) || 0;

        followersCount.textContent = data.following
            ? currentCount + 1
            : Math.max(0, currentCount - 1);

    } catch (error) {
        console.error("Follow action error:", error);
        alert(error.message || "Unable to update follow status.");
    } finally {
        publicFollowButton.disabled = false;
    }
});


// SEND CONNECTION REQUEST FROM PUBLIC PROFILE

publicConnectionButton.addEventListener("click", async () => {
    const token = sessionStorage.getItem("campusToken");

    if (!token || !currentPublicUserId) {
        alert("Please log in again.");
        return;
    }

    publicConnectionButton.disabled = true;
    publicConnectionButton.textContent = "Sending...";

    try {
        const response = await fetch(
            `${API_BASE_URL}/connections/${currentPublicUserId}`,
            {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Content-Type": "application/json"
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to send connection request.");
        }

        publicConnectionButton.textContent = "Request Sent";
        publicConnectionButton.disabled = true;

        alert("Connection request sent successfully.");

    } catch (error) {
        console.error("Connection request error:", error);
        alert(error.message || "Unable to send connection request.");

        publicConnectionButton.disabled = false;
        publicConnectionButton.innerHTML =
            '<i data-lucide="user-plus"></i> Send Connection Request';

        if (window.lucide) lucide.createIcons();
    }
});

// OPEN CHAT FROM PUBLIC PROFILE
publicMessageButton.addEventListener("click", () => {
    if (!currentPublicUserId) {
        alert("Unable to identify this student.");
        return;
    }

    if (!window.Chat) {
        alert("Chat is not available. Please try again.");
        return;
    }

    window.showAppPage("chat");

    Chat.openConversation(
        currentPublicUserId,
        {
            id: currentPublicUserId,
            name: currentPublicUser?.name || "Student",
            profile: currentPublicUser?.details
                ? {
                    profileImage: currentPublicUser.details.profileImage
                }
                : null
        }
    );
});

// RETURN FROM PUBLIC PROFILE
const backToPreviousPage = document.getElementById("backToPreviousPage");

backToPreviousPage.addEventListener("click", () => {
    currentPublicUserId = null;

    const pageMap = {
        pageContent: "home",
        matchingPage: "matching",
        explorePage: "explore",
        savedPage: "saved",
        profilePage: "profile",
        campusPage: "campus",
        chatPage: "chat"
    };

    window.showAppPage(pageMap[previousPage] || "home");
});

function renderProfile() {
    profileName.textContent = profile.name;
    profileUsername.textContent = "";
    profileBio.textContent = profile.bio || "No bio added yet.";
    profileCollege.textContent = profile.college || "College not added";

    // DISPLAY PROFILE IMAGE
    const profileAvatar = document.getElementById("profileAvatar");

if (profileAvatar) {
    profileAvatar.src = profile.profileImage
        ? campusImageUrl(profile.profileImage)
        : campusAvatarDataUrl(profile.name);

    profileAvatar.alt = `${profile.name || "User"} profile picture`;

    profileAvatar.onerror = () => {
        profileAvatar.src = campusAvatarDataUrl(profile.name);
    };
}

    // DISPLAY COVER IMAGE
    const profileCover = document.getElementById("profileCover");

if (profileCover) {
    profileCover.style.backgroundImage = profile.coverImage
        ? `url("${campusImageUrl(profile.coverImage)}")`
        : "none";

    profileCover.style.backgroundColor = "#E9E6FF";
    profileCover.style.backgroundSize = "cover";
    profileCover.style.backgroundPosition = "center";
    profileCover.style.backgroundRepeat = "no-repeat";
}
}


// DISPLAY INTERESTS ON MAIN PROFILE
function renderMainProfileInterests() {
    if (!profileInterestsList) return;

    profileInterestsList.innerHTML = "";

    if (savedInterests.length === 0) {
        profileInterestsList.innerHTML =
            '<p class="interests-empty">No interests added yet.</p>';
        return;
    }

    savedInterests.forEach(interest => {
        const tag = document.createElement("span");
        tag.className = "profile-interest-tag";
        tag.textContent = interest.name;

        profileInterestsList.appendChild(tag);
    });
}


async function loadColleges() {
const collegeSelect = document.getElementById("verificationCollege");

if (!collegeSelect) return;

try {
    const response = await fetch(`${API_BASE_URL}/colleges`);
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Unable to load colleges.");
    }

    collegeSelect.innerHTML = `
        <option value="">Select your college</option>
    `;

    data.colleges.forEach(college => {
        const option = document.createElement("option");

        option.value = college.id;
        option.textContent = college.name;

        collegeSelect.appendChild(option);
    });

} catch (error) {
    console.error("College loading error:", error);

    collegeSelect.innerHTML = `
        <option value="">Unable to load colleges</option>
    `;
}

}

// LOAD COLLEGE VERIFICATION STATUS

async function loadCollegeVerificationStatus() {
    const token = sessionStorage.getItem("campusToken");

    if (!token) return;

    const statusElement = document.getElementById(
        "collegeVerificationStatus"
    );

    const verificationCard = document.querySelector(".college-verification-section");

    const formElement = document.getElementById(
        "collegeVerificationForm"
    );

    const messageElement = document.getElementById(
        "collegeVerificationMessage"
    );

    try {
        const response = await fetch(
            `${API_BASE_URL}/verification/college/status`,
            {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Could not load verification status.");
        }

        const verification = data.verification;

        if (!verification) {
            statusElement.textContent = "Not Started";
            formElement.style.display = "block";
            return;
        }

        const status = verification.status;

        const statusLabels = {
            PENDING: "OTP Verification Pending",
            EMAIL_VERIFIED: "Awaiting Admin Review",
            APPROVED: "College Verified",
            REJECTED: "Verification Rejected"
        };

        statusElement.textContent =
            statusLabels[status] || status;

        // APPROVED: Hide the complete verification card
if (status === "APPROVED") {
    verificationCard.style.display = "none";
    return;
}

// EMAIL_VERIFIED: Awaiting admin approval
if (status === "EMAIL_VERIFIED") {
    verificationCard.style.display = "block";
    formElement.style.display = "none";
} else {
    verificationCard.style.display = "block";
    formElement.style.display = "block";
}

        if (verification.college) {
            messageElement.textContent =
                `College: ${verification.college.name}`;
        }

        if (status === "REJECTED") {
            messageElement.textContent =
                "Your verification request was rejected. Please contact support.";
        }

    } catch (error) {
        console.error("Verification status loading error:", error);
    }
}

// REQUEST COLLEGE EMAIL OTP

async function requestCollegeOtp() {
    const collegeId = document.getElementById("verificationCollege").value;
    const collegeEmail = document.getElementById("collegeVerificationEmail").value.trim();

    const message = document.getElementById("collegeVerificationMessage");
    const otpSection = document.getElementById("collegeOtpSection");
    const requestButton = document.getElementById("requestCollegeOtp");

    const token = sessionStorage.getItem("campusToken");

    message.textContent = "";

    if (!token) {
        message.textContent = "Please log in again.";
        return;
    }

    if (!collegeId || !collegeEmail) {
        message.textContent = "Please select your college and enter your official college email.";
        return;
    }

    requestButton.disabled = true;
    requestButton.textContent = "Sending OTP...";

    try {
        const response = await fetch(
            `${API_BASE_URL}/verification/college/request`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({
                    collegeId: Number(collegeId),
                    collegeEmail
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Could not send OTP.");
        }

        message.textContent = data.message;
        otpSection.style.display = "block";

    } catch (error) {
        message.textContent = error.message;
        console.error("College OTP request error:", error);

    } finally {
        requestButton.disabled = false;
        requestButton.textContent = "Send Verification OTP";
    }
}

// VERIFY COLLEGE EMAIL OTP

async function verifyCollegeOtp() {
    const collegeEmail = document
        .getElementById("collegeVerificationEmail")
        .value.trim();

    const otp = document
        .getElementById("collegeVerificationOtp")
        .value.trim();

    const message = document.getElementById("collegeVerificationMessage");
    const verifyButton = document.getElementById("verifyCollegeOtp");

    const token = sessionStorage.getItem("campusToken");

    message.textContent = "";

    if (!token) {
        message.textContent = "Please log in again.";
        return;
    }

    if (!/^\d{6}$/.test(otp)) {
        message.textContent = "Enter a valid six-digit OTP.";
        return;
    }

    verifyButton.disabled = true;
    verifyButton.textContent = "Verifying...";

    try {
        const response = await fetch(
            `${API_BASE_URL}/verification/college/verify`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({
                    collegeEmail,
                    otp
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "OTP verification failed.");
        }

        message.textContent = data.message;

        document.getElementById("collegeVerificationStatus").textContent =
            "Awaiting Admin Review";

        document.getElementById("collegeVerificationForm").style.display =
            "none";

    } catch (error) {
        message.textContent = error.message;
        console.error("College email verification error:", error);

    } finally {
        verifyButton.disabled = false;
        verifyButton.textContent = "Verify College Email";
    }
}

async function loadMyProfile() {
    const token = sessionStorage.getItem("campusToken");

    if (!token) {
        console.error("No authentication token found. Please log in.");
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/profile/me`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to load profile.");
        }

        const userProfile = data.profile;

        profile.id = userProfile.id;
        profile.name = userProfile.name;
        profile.email = userProfile.email;
        profile.bio = userProfile.details?.bio || "";
        profile.course = userProfile.details?.course || "";
        profile.graduationYear = userProfile.details?.graduationYear || null;
        profile.college = userProfile.college?.name || "";
        profile.interests = userProfile.interests || [];
        savedInterests = profile.interests;
        profile.profileImage = userProfile.details?.profileImage || null;
        profile.coverImage = userProfile.details?.coverImage || null;

        renderProfile();
        
        await loadFollowStats(profile.id);
        console.log("Profile loaded successfully.");
        console.log("College data from API:", userProfile.college);

    } catch (error) {
        console.error("Profile loading error:", error.message);
    }
}

async function loadFollowStats(userId) {
    const token = sessionStorage.getItem("campusToken");

    if (!token || !userId) return;

    try {
        const headers = {
            "Authorization": `Bearer ${token}`
        };

        const [followersResponse, followingResponse] = await Promise.all([
            fetch(`${API_BASE_URL}/follows/${userId}/followers`, {
                headers
            }),
            fetch(`${API_BASE_URL}/follows/${userId}/following`, {
                headers
            })
        ]);

        const followersData = await followersResponse.json();
        const followingData = await followingResponse.json();

        if (!followersResponse.ok) {
            throw new Error(followersData.message || "Unable to load followers.");
        }

        if (!followingResponse.ok) {
            throw new Error(followingData.message || "Unable to load following.");
        }

        document.getElementById("profileFollowersCount").textContent =
            (followersData.followers || []).length;

        document.getElementById("profileFollowingCount").textContent =
            (followingData.following || []).length;

    } catch (error) {
        console.error("Follow statistics loading error:", error);
    }
}

    async function renderProfilePosts() {
    const token = sessionStorage.getItem("campusToken");

    if (!token) return;

    profilePostsGrid.innerHTML = "";
    profileEmptyState.style.display = "block";

    try {
        const response = await fetch(`${API_BASE_URL}/posts/my`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to load posts.");
        }

        const myPosts = data.posts || [];

        document.getElementById("profilePostCount").textContent =
            myPosts.length;

        if (myPosts.length === 0) return;

        profileEmptyState.style.display = "none";

        myPosts.forEach(post => {
            const card = document.createElement("div");
            card.className = "profile-post-card";

            const media = createProfilePostMedia(post);

card.appendChild(media);

            card.addEventListener("click", () => {
                if (window.openCampusPostDetails) {
                    window.openCampusPostDetails(post.id);
                }
            });

            profilePostsGrid.appendChild(card);
        });

    } catch (error) {
        console.error("Profile posts loading error:", error);
    }
}

    // PROFILE NAVIGATION

    document.addEventListener("click", event => {

        const profileLink = event.target.closest('[data-page="profile"]');

        if (profileLink) {
            event.preventDefault();
            showProfilePage();
        }

    });

// EDIT PROFILE MODAL

document.getElementById("editProfileBtn").addEventListener("click", () => {

document.getElementById("editName").value = profile.name || "";
document.getElementById("editEmail").value = profile.email || "";
document.getElementById("editBio").value = profile.bio || "";
document.getElementById("editCourse").value = profile.course || "";
document.getElementById("editGraduationYear").value =
    profile.graduationYear || "";

editModal.style.display = "flex";

});

document.getElementById("closeEditProfile").addEventListener("click", () => {
editModal.style.display = "none";
});

editProfileForm.addEventListener("submit", async event => {

event.preventDefault();

const token = sessionStorage.getItem("campusToken");

if (!token) {
    alert("Please log in again.");
    return;
}

const bio = document.getElementById("editBio").value.trim();
const course = document.getElementById("editCourse").value.trim();
const graduationYearValue =
    document.getElementById("editGraduationYear").value.trim();

const updatedData = {
    bio,
    course
};

if (graduationYearValue !== "") {
    updatedData.graduationYear = Number(graduationYearValue);
}

try {

    const response = await fetch(`${API_BASE_URL}/profile/me`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(updatedData)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Could not update profile.");
    }

    profile.bio = data.profile.bio || "";
    profile.course = data.profile.course || "";
    profile.graduationYear = data.profile.graduationYear || null;

    renderProfile();

    editModal.style.display = "none";

    alert("Profile updated successfully.");

} catch (error) {
    console.error("Profile update error:", error);
    alert(error.message || "Unable to update profile.");
}

});

// PROFILE IMAGE UPLOAD

const avatarInput = document.getElementById("avatarInput");

document.getElementById("editAvatarBtn").addEventListener("click", () => {
    avatarInput.click();
});

avatarInput.addEventListener("change", async () => {

    const file = avatarInput.files[0];

    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
        alert("Please select a JPG, PNG or WEBP image.");
        avatarInput.value = "";
        return;
    }

    if (file.size > 2 * 1024 * 1024) {
        alert("Image must be smaller than 2 MB.");
        avatarInput.value = "";
        return;
    }

    const token = sessionStorage.getItem("campusToken");

    if (!token) {
        alert("Please log in again.");
        return;
    }

    const formData = new FormData();
    formData.append("image", file);

    try {

        const response = await fetch(`${API_BASE_URL}/profile/image`, {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${token}`
            },
            body: formData
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Image upload failed.");
        }

        profile.profileImage = data.profileImage;

        const profileAvatar = document.getElementById("profileAvatar");

        profileAvatar.src = campusImageUrl(data.profileImage);

profileAvatar.onerror = () => {
    profileAvatar.src = campusAvatarDataUrl(profile.name);
};
        
        alert("Profile image updated successfully.");

    } catch (error) {

        console.error("Profile image upload error:", error);
        alert(error.message || "Unable to upload profile image.");

    } finally {
        avatarInput.value = "";
    }

});

// REMOVE PROFILE IMAGE

const removeAvatarBtn = document.getElementById("removeAvatarBtn");

removeAvatarBtn.addEventListener("click", async () => {

    const token = sessionStorage.getItem("campusToken");

    if (!token) {
        alert("Please log in again.");
        return;
    }

    const confirmed = confirm(
        "Are you sure you want to remove your profile picture?"
    );

    if (!confirmed) return;

    removeAvatarBtn.disabled = true;

    try {

        const response = await fetch(`${API_BASE_URL}/profile/image`, {
            method: "DELETE",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to remove profile image.");
        }

        profile.profileImage = null;

        document.getElementById("profileAvatar").src =
            campusAvatarDataUrl(profile.name);

        alert("Profile picture removed successfully.");

    } catch (error) {

        console.error("Profile image removal error:", error);
        alert(error.message);

    } finally {
        removeAvatarBtn.disabled = false;
    }

});


// COVER IMAGE UPLOAD

if (editCoverBtn && coverInput) {

    editCoverBtn.addEventListener("click", () => {
        coverInput.click();
    });

    coverInput.addEventListener("change", async () => {

        const file = coverInput.files[0];

        if (!file) return;

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (!allowedTypes.includes(file.type)) {
            alert("Please select a JPG, PNG or WEBP image.");
            coverInput.value = "";
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            alert("Cover image must be smaller than 2 MB.");
            coverInput.value = "";
            return;
        }

        const token = sessionStorage.getItem("campusToken");

        if (!token) {
            alert("Please log in again.");
            coverInput.value = "";
            return;
        }

        const formData = new FormData();
        formData.append("image", file);

        editCoverBtn.disabled = true;

        try {
            const response = await fetch(`${API_BASE_URL}/profile/cover`, {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${token}`
                },
                body: formData
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Cover upload failed.");
            }

            profile.coverImage = data.coverImage;

console.log("Uploaded cover image:", data.coverImage);
console.log(
    "Cover image URL:",
    `https://campuslife-g35b.onrender.com${data.coverImage}`
);

            renderProfile();

            alert("Cover image updated successfully.");

        } catch (error) {
            console.error("Cover image upload error:", error);
            alert(error.message || "Unable to upload cover image.");

        } finally {
            editCoverBtn.disabled = false;
            coverInput.value = "";
        }
    });
}



// REMOVE COVER IMAGE

const removeCoverBtn = document.getElementById("removeCoverBtn");

if (removeCoverBtn) {
    removeCoverBtn.addEventListener("click", async () => {

        const token = sessionStorage.getItem("campusToken");

        if (!token) {
            alert("Please log in again.");
            return;
        }

        if (!profile.coverImage) {
            alert("No cover image to remove.");
            return;
        }

        const confirmed = confirm(
            "Are you sure you want to remove your cover image?"
        );

        if (!confirmed) return;

        removeCoverBtn.disabled = true;

        try {
            const response = await fetch(`${API_BASE_URL}/profile/cover`, {
                method: "DELETE",
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Unable to remove cover image."
                );
            }

            profile.coverImage = null;
            renderProfile();

            alert("Cover image removed successfully.");

        } catch (error) {
            console.error("Cover image removal error:", error);
            alert(error.message);

        } finally {
            removeCoverBtn.disabled = false;
        }
    });
}


// ========================================
// PROFILE INTERESTS MANAGEMENT
// ========================================

const editInterestsList = document.getElementById("editInterestsList");
const newInterestInput = document.getElementById("newInterestInput");
const addInterestBtn = document.getElementById("addInterestBtn");

const editInterestsBtn = document.getElementById("editProfileBtn");

let savedInterests = [];


// API REQUEST HELPER

async function interestRequest(url, method = "GET", body = null) {

    const token = sessionStorage.getItem("campusToken");

    if (!token) {
        throw new Error("Please log in again.");
    }

    const options = {
        method,
        headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json"
        }
    };

    if (body) {
        options.body = JSON.stringify(body);
    }

    const response = await fetch(`${API_BASE_URL}${url}`, options);

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Something went wrong.");
    }

    return data;
}


// LOAD INTERESTS

async function loadProfileInterests() {

    editInterestsList.innerHTML = "<p>Loading interests...</p>";

    try {

        const data = await interestRequest("/profile/interests");

        savedInterests = data.interests || [];

        renderProfileInterests();

    } catch (error) {

        console.error("Load interests error:", error);

        editInterestsList.textContent = error.message;

    }
}


// DISPLAY INTERESTS

function renderProfileInterests() {

    editInterestsList.innerHTML = "";

    if (savedInterests.length === 0) {

        editInterestsList.innerHTML =
            '<p class="interests-empty">No interests added yet.</p>';

        return;
    }

    savedInterests.forEach(interest => {

        const tag = document.createElement("div");
        tag.className = "edit-interest-tag";

        const name = document.createElement("span");
        name.textContent = interest.name;

        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.className = "remove-interest-btn";
        removeBtn.title = "Remove interest";

        removeBtn.innerHTML = '<i data-lucide="x"></i>';

        removeBtn.addEventListener("click", () => {
            removeProfileInterest(interest.id);
        });

        tag.appendChild(name);
        tag.appendChild(removeBtn);

        editInterestsList.appendChild(tag);

    });

    if (window.lucide) {
        lucide.createIcons();
    }

    renderMainProfileInterests();
}


// ADD INTEREST

async function addProfileInterest() {

    const name = newInterestInput.value.trim().toLowerCase();

    if (!name) {
        alert("Please enter an interest.");
        return;
    }

    if (savedInterests.length >= 20) {
        alert("You can add a maximum of 20 interests.");
        return;
    }

    if (savedInterests.some(item => item.name.toLowerCase() === name)) {
        alert("This interest already exists.");
        return;
    }

    addInterestBtn.disabled = true;

    try {

        await interestRequest("/profile/interests", "PUT", {
            interests: [name]
        });

        newInterestInput.value = "";

        await loadProfileInterests();

    } catch (error) {

        console.error("Add interest error:", error);

        alert(error.message);

    } finally {

        addInterestBtn.disabled = false;

    }
}


// REMOVE INTEREST

async function removeProfileInterest(interestId) {

    const confirmed = confirm("Remove this interest from your profile?");

    if (!confirmed) return;

    try {

        await interestRequest(
            `/profile/interests/${interestId}`,
            "DELETE"
        );

        await loadProfileInterests();

    } catch (error) {

        console.error("Remove interest error:", error);

        alert(error.message);

    }
}


// EVENT LISTENERS

addInterestBtn.addEventListener("click", addProfileInterest);

newInterestInput.addEventListener("keydown", event => {

    if (event.key === "Enter") {

        event.preventDefault();

        addProfileInterest();

    }

});

editInterestsBtn.addEventListener("click", loadProfileInterests);

    // UPDATE PROFILE WHEN POSTS CHANGE

    document.addEventListener("campusPostsUpdated", () => {

        if (profilePage.style.display !== "none") {
            renderProfilePosts();
        }

    });

    loadMyProfile();
    loadProfileInterests();
    loadColleges();
    loadCollegeVerificationStatus();
    document.getElementById("requestCollegeOtp")
    .addEventListener("click", requestCollegeOtp);
    document.getElementById("verifyCollegeOtp")
    .addEventListener("click", verifyCollegeOtp);


});
