document.addEventListener("DOMContentLoaded", () => {

    const createStoryBtn = document.getElementById("createStoryBtn");

    const createModal = document.getElementById("storyCreateModal");
    const closeStoryModal = document.getElementById("closeStoryModal");

    const storyForm = document.getElementById("storyForm");
    const storyImage = document.getElementById("storyImage");
    const storyPreview = document.getElementById("storyImagePreview");
    const storyPreviewImg = document.getElementById("storyPreviewImg");
    const storyPreviewVideo = document.getElementById("storyPreviewVideo");
    const storyCaption = document.getElementById("storyCaption");

    const storyViewer = document.getElementById("storyViewer");
    const closeViewer = document.getElementById("closeStoryViewer");
    const deleteStoryBtn = document.getElementById("deleteStoryBtn");

    const viewerImage = document.getElementById("viewerImage");
    const viewerVideo = document.getElementById("viewerVideo");
    const viewerName = document.getElementById("viewerName");
    const viewerAvatar = document.getElementById("viewerAvatar");
    const viewerCaption = document.getElementById("viewerCaption");
    const viewerTime = document.getElementById("viewerTime");

    const progressContainer = document.getElementById("storyProgress");

    const storiesContainer = document.getElementById("storiesContainer");

    let selectedImageURL = null;
    let currentStoryIndex = 0;
    let storyTimer = null;

    const IMAGE_STORY_DURATION = 5000;
const MAX_VIDEO_STORY_DURATION = 30000;
let currentStoryDuration = IMAGE_STORY_DURATION;
    const STORY_EXPIRY = 24 * 60 * 60 * 1000;

    function getStoryMediaUrl(path) {
    if (!path) return "";

    return new URL(
        path,
        "https://campuslife-g35b.onrender.com/"
    ).href;
    }

// STORIES FROM BACKEND
let stories = [];

const currentUser = JSON.parse(
    localStorage.getItem("campusUser") || "null"
);

const currentUserId = Number(currentUser?.id);

const storyViewsBtn = document.getElementById("storyViewsBtn");
const storyViewsCount = document.getElementById("storyViewsCount");
const storyViewsPanel = document.getElementById("storyViewsPanel");
const storyViewsList = document.getElementById("storyViewsList");
const closeStoryViews = document.getElementById("closeStoryViews");
const storyLikersList = document.getElementById("storyLikersList");
const storyLikeBtn = document.getElementById("storyLikeBtn");
const storyLikeCount = document.getElementById("storyLikeCount");

// LOAD STORIES FROM BACKEND
async function loadStories() {
    try {
        const token = localStorage.getItem("campusToken");

        if (!token) {
            console.log("Please log in to view stories.");
            return;
        }

        const response = await fetch("https://campuslife-g35b.onrender.com/api/stories", {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Failed to load stories.");
        }

        stories = data.stories.map(story => ({
    id: story.id,
    userId: story.user.id,
    username: story.user.name,
    avatar: (story.user.name || "?").trim().charAt(0).toUpperCase() || "?",
    profileImage: story.user.profile?.profileImage || null,
    image: getStoryMediaUrl(story.image),
    mediaType: story.mediaType || "IMAGE",
    caption: story.caption || "",
    createdAt: new Date(story.createdAt).getTime(),
    viewedByCurrentUser: story.viewedByCurrentUser
}));

        renderStories();

    } catch (error) {
        console.error("Load stories error:", error);
    }
}


    // REMOVE EXPIRED STORIES

    function removeExpiredStories() {

        const now = Date.now();

        stories = stories.filter(story =>
            now - story.createdAt < STORY_EXPIRY
        );

    }


    // DISPLAY STORIES

    function renderStories() {
    removeExpiredStories();

    storiesContainer.querySelectorAll("[data-story-id]").forEach(element => {
        element.remove();
    });

    // Group stories by user
    const groupedStories = new Map();

    stories.forEach(story => {
        if (!groupedStories.has(story.userId)) {
            groupedStories.set(story.userId, []);
        }

        groupedStories.get(story.userId).push(story);
    });

    const sortedGroups = [...groupedStories.entries()].sort(([userIdA], [userIdB]) => {
    if (userIdA === currentUserId) return -1;
    if (userIdB === currentUserId) return 1;
    return 0;
});

sortedGroups.forEach(([userId, userStories]) => {
        const story = userStories[0];

        const storyElement = document.createElement("div");
        storyElement.className = "story";
        storyElement.dataset.storyId = story.id;

        const circle = document.createElement("div");
        circle.className = "story-circle";

        // Apply seen/unseen indicator
        if (story.userId !== currentUserId) {
            const hasUnseenStories = userStories.some(
                userStory => !userStory.viewedByCurrentUser
            );

            circle.classList.add(
                hasUnseenStories ? "story-unseen" : "story-seen"
            );
        }

        if (story.profileImage) {
    const img = document.createElement("img");

    img.src = story.profileImage.startsWith("http")
        ? story.profileImage
        : `https://campuslife-g35b.onrender.com${story.profileImage}`;

    img.alt = story.username || "User";
    img.className = "story-profile-image";

    img.onerror = () => {
        img.remove();

        const initial = document.createElement("span");
        initial.className = "story-initial";
        initial.textContent = story.avatar || "?";

        circle.appendChild(initial);
    };

    circle.appendChild(img);

} else {
    const initial = document.createElement("span");

    initial.className = "story-initial";
    initial.textContent = story.avatar || "?";

    circle.appendChild(initial);
}

        const name = document.createElement("span");
        name.textContent = story.userId === currentUserId
            ? "Your Story"
            : story.username;

        storyElement.append(circle, name);
        storiesContainer.appendChild(storyElement);
    });

    if (window.lucide) {
        lucide.createIcons();
    }
}


    // OPEN CREATE STORY MODAL

    createStoryBtn.addEventListener("click", () => {

        createModal.style.display = "flex";

    });


    // CLOSE CREATE STORY MODAL

    closeStoryModal.addEventListener("click", closeCreateModal);

    function closeCreateModal() {
    createModal.style.display = "none";

    storyForm.reset();

    storyPreview.style.display = "none";

    storyPreviewImg.src = "";
    storyPreviewImg.style.display = "none";

    storyPreviewVideo.pause();
    storyPreviewVideo.removeAttribute("src");
    storyPreviewVideo.load();
    storyPreviewVideo.style.display = "none";

    if (selectedImageURL) {
        URL.revokeObjectURL(selectedImageURL);
        selectedImageURL = null;
    }
}


    // IMAGE PREVIEW

    // IMAGE AND VIDEO PREVIEW
storyImage.addEventListener("change", () => {
    const file = storyImage.files[0];

    if (!file) return;

    const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/webp",
        "video/mp4",
        "video/webm"
    ];

    if (!allowedTypes.includes(file.type)) {
        alert("Please select a JPG, PNG, WEBP, MP4 or WEBM file.");
        storyImage.value = "";
        return;
    }

    if (file.size > 50 * 1024 * 1024) {
        alert("Media must be smaller than 50 MB.");
        storyImage.value = "";
        return;
    }

    if (selectedImageURL) {
        URL.revokeObjectURL(selectedImageURL);
    }

    selectedImageURL = URL.createObjectURL(file);

    storyPreview.style.display = "block";

    if (file.type.startsWith("video/")) {
        storyPreviewImg.style.display = "none";

        storyPreviewVideo.src = selectedImageURL;
        storyPreviewVideo.style.display = "block";
        storyPreviewVideo.load();

    } else {
        storyPreviewVideo.pause();
        storyPreviewVideo.removeAttribute("src");
        storyPreviewVideo.load();
        storyPreviewVideo.style.display = "none";

        storyPreviewImg.src = selectedImageURL;
        storyPreviewImg.style.display = "block";
    }
});


// PUBLISH STORY

// PUBLISH STORY
storyForm.addEventListener("submit", async event => {
    event.preventDefault();

    const file = storyImage.files[0];

    if (!file) {
        alert("Please select an image or video.");
        return;
    }

    try {
        const token = localStorage.getItem("campusToken");

        if (!token) {
            throw new Error("Please log in again.");
        }

        const formData = new FormData();

        // IMPORTANT: Attach the actual media file
        formData.append("image", file);

        formData.append(
            "mediaType",
            file.type.startsWith("video/") ? "VIDEO" : "IMAGE"
        );

        formData.append("caption", storyCaption.value.trim());

        const response = await fetch(
            "https://campuslife-g35b.onrender.com/api/stories",
            {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${token}`
                },
                body: formData
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to publish story.");
        }

        const story = data.story;

        stories.unshift({
            id: story.id,
            userId: story.user.id,
            username: story.user.name,
            profileImage: story.user.profile?.profileImage || null,
            avatar: story.user.name.charAt(0).toUpperCase(),
            image: getStoryMediaUrl(story.image),
            mediaType: story.mediaType || (
                file.type.startsWith("video/") ? "VIDEO" : "IMAGE"
            ),
            caption: story.caption || "",
            createdAt: new Date(story.createdAt).getTime()
        });

        closeCreateModal();
        renderStories();

        alert("Story shared successfully.");

    } catch (error) {
        console.error("Publish story error:", error);
        alert(error.message || "Unable to publish story.");
    }
});
    
    // OPEN STORY VIEWER

    storiesContainer.addEventListener("click", event => {

        const storyElement = event.target.closest("[data-story-id]");

        if (!storyElement) return;

        const storyId = Number(storyElement.dataset.storyId);

        const index = stories.findIndex(story => story.id === storyId);

        if (index !== -1) {
            openStory(index);
        }

    });


    async function openStory(index) {
    removeExpiredStories();

    if (index < 0 || index >= stories.length) return;

    currentStoryIndex = index;

    const story = stories[index];

    storyViewer.style.display = "flex";
    document.body.style.overflow = "hidden";

    displayCurrentStory();

    // Record view in backend
    try {
        const token = localStorage.getItem("campusToken");
        if (token && story.userId !== currentUserId) {
            await fetch(
                `https://campuslife-g35b.onrender.com/api/stories/${story.id}/view`,
                {
                    method: "POST",
                    headers: {
                        "Authorization": `Bearer ${token}`
                    }
                }
            );
        }
    } catch (error) {
        console.error("Story view error:", error);
    }
}


// LOAD STORY VIEWS
async function loadStoryViews(story) {
    if (!storyViewsBtn || !storyViewsCount || !storyViewsList) return;

    // Only the story owner can see the viewers button
    if (story.userId !== currentUserId) {
        storyViewsBtn.style.display = "none";
        storyViewsPanel.style.display = "none";
        return;
    }

    storyViewsBtn.style.display = "flex";
    storyViewsCount.textContent = "0";
    storyViewsList.textContent = "Loading...";

    try {
        const token = localStorage.getItem("campusToken");
        const response = await fetch(
            `https://campuslife-g35b.onrender.com/api/stories/${story.id}/views`,
            {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        const data = await response.json();
        console.log("Story viewers response:", data.views);

        console.table(
    data.views.map(view => ({
        name: view.user.name,
        profileImage: view.user.profile?.profileImage
    }))
);

        if (!response.ok) {
            throw new Error(data.message || "Could not load story views.");
        }

        storyViewsCount.textContent = data.count;

        storyViewsList.textContent = "";

        if (!data.views.length) {
            storyViewsList.textContent = "No views yet.";
            return;
        }

        data.views.forEach(view => {
            const item = document.createElement("div");
            item.className = "story-viewer-item";

            const name = document.createElement("span");
            name.textContent = view.user.name;

            const profileImage = view.user.profile?.profileImage;

            if (profileImage) {
                const img = document.createElement("img");
                img.src = profileImage.startsWith("http")
                    ? profileImage
                    : `https://campuslife-g35b.onrender.com${profileImage}`;
                img.alt = view.user.name;
                item.appendChild(img);
            }

            item.appendChild(name);
            storyViewsList.appendChild(item);
        });

    } catch (error) {
        console.error("Load story views error:", error);
        storyViewsList.textContent = "Unable to load viewers.";
    }
}

// LOAD STORY LIKERS (OWNER ONLY)
async function loadStoryLikers(story) {
    if (!storyLikersList) return;

    storyLikersList.textContent = "Loading...";

    try {
        const token = localStorage.getItem("campusToken");

        const response = await fetch(
            `https://campuslife-g35b.onrender.com/api/stories/${story.id}/likers`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Could not load story likers.");
        }

        storyLikersList.textContent = "";

        if (!data.likes.length) {
            storyLikersList.textContent = "No likes yet.";
            return;
        }

        data.likes.forEach(like => {
            const user = like.user;

            const item = document.createElement("div");
            item.className = "story-viewer-item";

            const name = document.createElement("span");
            name.textContent = user.name;

            const profileImage = user.profile?.profileImage;

            if (profileImage) {
                const img = document.createElement("img");

                img.src = profileImage.startsWith("http")
                    ? profileImage
                    : `https://campuslife-g35b.onrender.com${profileImage}`;

                img.alt = user.name;
                item.appendChild(img);
            }

            item.appendChild(name);
            storyLikersList.appendChild(item);
        });

    } catch (error) {
        console.error("Load story likers error:", error);
        storyLikersList.textContent = "Unable to load likers.";
    }
}

   function displayCurrentStory() {
    clearTimeout(storyTimer);

    const story = stories[currentStoryIndex];

    if (!story) {
        closeStoryViewer();
        return;
    }

    // Show Delete button only to the story owner
    if (deleteStoryBtn) {
        deleteStoryBtn.style.display =
            Number(story.userId) === currentUserId ? "flex" : "none";
    }

        // Display image or video
viewerVideo.pause();
viewerVideo.removeAttribute("src");
viewerVideo.load();

if (story.mediaType === "VIDEO") {
    viewerImage.style.display = "none";

    viewerVideo.src = story.image;
    viewerVideo.style.display = "block";
    viewerVideo.load();

    // Start playback when the video is ready
    viewerVideo.play().catch(error => {
        console.log("Video playback requires user interaction:", error);
    });

} else {
    viewerVideo.style.display = "none";

    viewerImage.src = story.image;
    viewerImage.style.display = "block";
}
        // Load viewer count for the current story
storyViewsPanel.style.display = "none";
storyViewsPanel.style.display = "none";
loadStoryLikes(story);
loadStoryViews(story);

if (story.userId === currentUserId) {
    loadStoryLikers(story);
} else {
    storyLikersList.textContent = "";
}

        viewerName.textContent = story.username;

        viewerAvatar.innerHTML = "";

if (story.profileImage) {
    const avatarImg = document.createElement("img");

    avatarImg.src = story.profileImage.startsWith("http")
        ? story.profileImage
        : `https://campuslife-g35b.onrender.com${story.profileImage}`;

    avatarImg.alt = story.username;
    avatarImg.className = "story-viewer-profile-image";

    viewerAvatar.appendChild(avatarImg);
} else {
    viewerAvatar.textContent = story.avatar;
}

        viewerCaption.textContent = story.caption;

        viewerTime.textContent = "Recently shared";

       progressContainer.innerHTML = "";

const userStories = stories.filter(
    item => item.userId === story.userId
);

const userStoryIndex = userStories.findIndex(
    item => item.id === story.id
);

userStories.forEach((item, index) => {
    const segment = document.createElement("div");
    segment.className = "story-progress-segment";

    const fill = document.createElement("div");
    fill.className = "story-progress-fill";

    if (index < userStoryIndex) {
        fill.style.width = "100%";
    }

    if (index === userStoryIndex) {
        fill.style.transition = `width ${currentStoryDuration}ms linear`;

        requestAnimationFrame(() => {
            fill.style.width = "100%";
        });
    }

    segment.appendChild(fill);
    progressContainer.appendChild(segment);
});

        storyTimer = setTimeout(() => {
            nextStory();
        }, currentStoryDuration);

    }


async function loadStoryLikes(story) {
    try {
        const token = localStorage.getItem("campusToken");
        const response = await fetch(
            `https://campuslife-g35b.onrender.com/api/stories/${story.id}/likes`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Failed to load story likes");
        }

        storyLikeCount.textContent = data.likeCount;

        storyLikeBtn.classList.toggle("liked", data.liked);
        storyLikeBtn.querySelector("i").style.fill =
            data.liked ? "currentColor" : "none";

    } catch (error) {
        console.error("Error loading story likes:", error);
    }
}


storyLikeBtn.addEventListener("click", async () => {
    const story = stories[currentStoryIndex];

    if (!story) return;

    try {
        const token = localStorage.getItem("campusToken");

        const response = await fetch(
                `https://campuslife-g35b.onrender.com/api/stories/${story.id}/like`,
            {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Failed to update like");
        }

        storyLikeCount.textContent = data.likeCount;
        storyLikeBtn.classList.toggle("liked", data.liked);

        storyLikeBtn.querySelector("i").style.fill =
            data.liked ? "currentColor" : "none";

    } catch (error) {
        console.error("Error updating story like:", error);
    }
});

    // NEXT STORY

   function nextStory() {
    const currentStory = stories[currentStoryIndex];

    if (!currentStory) {
        closeStoryViewer();
        return;
    }

    const userStories = stories.filter(
        story => story.userId === currentStory.userId
    );

    const currentUserStoryIndex = userStories.findIndex(
        story => story.id === currentStory.id
    );

    if (currentUserStoryIndex < userStories.length - 1) {
        const nextStoryId = userStories[currentUserStoryIndex + 1].id;

        currentStoryIndex = stories.findIndex(
            story => story.id === nextStoryId
        );

        displayCurrentStory();
    } else {
        closeStoryViewer();
    }
}


    // PREVIOUS STORY

    function previousStory() {
    const currentStory = stories[currentStoryIndex];

    if (!currentStory) return;

    const userStories = stories.filter(
        story => story.userId === currentStory.userId
    );

    const currentUserStoryIndex = userStories.findIndex(
        story => story.id === currentStory.id
    );

    if (currentUserStoryIndex > 0) {
        const previousStoryId = userStories[currentUserStoryIndex - 1].id;

        currentStoryIndex = stories.findIndex(
            story => story.id === previousStoryId
        );

        displayCurrentStory();
    }
}


    document.getElementById("nextStory").addEventListener("click", nextStory);

    document.getElementById("previousStory").addEventListener("click", previousStory);


// DELETE STORY

if (deleteStoryBtn) {
    deleteStoryBtn.addEventListener("click", async () => {
        const story = stories[currentStoryIndex];

        if (!story || story.userId !== currentUserId) {
            return;
        }

        if (!confirm("Are you sure you want to delete this story?")) {
            return;
        }

        try {
            const token = localStorage.getItem("campusToken");

            const response = await fetch(
                `https://campuslife-g35b.onrender.com/api/stories/${story.id}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to delete story.");
            }

            clearTimeout(storyTimer);

            viewerVideo.pause();

            stories = stories.filter(
                item => item.id !== story.id
            );

            renderStories();

            if (stories.length === 0) {
                closeStoryViewer();
            } else {
                currentStoryIndex = Math.min(
                    currentStoryIndex,
                    stories.length - 1
                );

                displayCurrentStory();
            }

            alert("Story deleted successfully.");

        } catch (error) {
            console.error("Delete story error:", error);
            alert(error.message || "Unable to delete story.");
        }
    });
}
    
    // CLOSE VIEWER

    closeViewer.addEventListener("click", closeStoryViewer);

    function closeStoryViewer() {
    clearTimeout(storyTimer);

    viewerVideo.pause();
    viewerVideo.removeAttribute("src");
    viewerVideo.load();
    viewerVideo.style.display = "none";

    storyViewer.style.display = "none";
    document.body.style.overflow = "";
}


    // OPEN AND CLOSE STORY VIEWS PANEL
storyViewsBtn.addEventListener("click", () => {
    const isVisible = storyViewsPanel.style.display === "block";

    storyViewsPanel.style.display = isVisible ? "none" : "block";
});

closeStoryViews.addEventListener("click", () => {
    storyViewsPanel.style.display = "none";
});


    // INITIALIZE

    loadStories();

});
