document.addEventListener("DOMContentLoaded", () => {
const postsContainer = document.getElementById("postsContainer");
const modal = document.getElementById("createPostModal");
const desktopCreateBtn = document.getElementById("createPostBtn");
const mobileCreateBtn = document.getElementById("mobileCreatePostBtn");
const closeModalBtn = document.getElementById("closePostModal");
const postForm = document.getElementById("createPostForm");
const captionInput = document.getElementById("postCaption");
const imageInput = document.getElementById("postImage");
const previewImage = document.getElementById("previewImage");
const previewVideo = document.getElementById("previewVideo");
const imagePreview = document.getElementById("imagePreview");
const removeImageBtn = document.getElementById("removeImage");
const captionCount = document.getElementById("captionCount");
const publishPostBtn = document.getElementById("publishPostBtn");

let posts = [];
let selectedImage = null;
let selectedImageURL = null;

let currentPage = 1;
let hasMorePosts = true;
let isLoadingPosts = false;
let postsObserver = null;

let feedSeed = "";
let feedSnapshotMaxId = null;


const token = () => localStorage.getItem("campusToken");

const currentUser = JSON.parse(
    localStorage.getItem("campusUser") || "null"
);

function imageUrl(path) {
    if (!path) return "";
    return path.startsWith("http")
        ? path
        : `https://campuslife-g35b.onrender.com${path}`;
}

function openModal() {
    modal.classList.add("show");
    document.body.style.overflow = "hidden";
}

function clearImage() {

    if (selectedImageURL) {
        URL.revokeObjectURL(selectedImageURL);
    }

    selectedImage = null;
    selectedImageURL = null;

    imageInput.value = "";

    previewImage.src = "";
    previewImage.style.display = "none";

    previewVideo.pause();
    previewVideo.removeAttribute("src");
    previewVideo.load();
    previewVideo.style.display = "none";

    imagePreview.classList.remove("show");
}

function closeModal() {
    modal.classList.remove("show");
    document.body.style.overflow = "";
    postForm.reset();
    captionCount.textContent = "0 / 1000";
    clearImage();
}

desktopCreateBtn?.addEventListener("click", openModal);
mobileCreateBtn?.addEventListener("click", openModal);
closeModalBtn?.addEventListener("click", closeModal);

modal?.addEventListener("click", event => {
    if (event.target === modal) closeModal();
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && modal.classList.contains("show")) {
        closeModal();
    }
});

captionInput?.addEventListener("input", () => {
    captionCount.textContent =
        `${captionInput.value.length} / 1000`;
});

imageInput?.addEventListener("change", () => {

    const file = imageInput.files[0];

    if (!file) return;

    const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/webp",
        "video/mp4",
        "video/webm"
    ];

    if (!allowedTypes.includes(file.type)) {
        alert("Please select JPG, PNG, WEBP, MP4 or WEBM.");
        clearImage();
        return;
    }

    if (file.size > 50 * 1024 * 1024) {
        alert("Media size must be below 50 MB.");
        clearImage();
        return;
    }

    clearImage();

    selectedImage = file;
    selectedImageURL = URL.createObjectURL(file);

    if (file.type.startsWith("video/")) {

        previewImage.style.display = "none";

        previewVideo.src = selectedImageURL;
        previewVideo.style.display = "block";

    } else {

        previewVideo.style.display = "none";

        previewImage.src = selectedImageURL;
        previewImage.style.display = "block";
    }

    imagePreview.classList.add("show");
});

removeImageBtn?.addEventListener("click", clearImage);

// LOAD POSTS WITH STABLE RANDOMIZED INFINITE SCROLL
async function loadPosts(reset = false) {
    if (isLoadingPosts) return;
    if (!reset && !hasMorePosts) return;

    isLoadingPosts = true;

    if (reset) {
        currentPage = 1;
        hasMorePosts = true;
        posts = [];

        // Start a new randomized feed session
        feedSeed = crypto.randomUUID();
        feedSnapshotMaxId = null;

        postsObserver?.disconnect();
        postsContainer
            .querySelector("#postsLoadingSentinel")
            ?.remove();

        postsContainer.innerHTML = "";
    }

    try {
        const params = new URLSearchParams({
            page: currentPage,
            limit: 10,
            seed: feedSeed
        });

        if (feedSnapshotMaxId !== null) {
            params.set("snapshotMaxId", feedSnapshotMaxId);
        }

        const response = await fetch(
            `${API_BASE_URL}/posts?${params.toString()}`,
            {
                headers: {
                    Authorization: `Bearer ${token()}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to load posts.");
        }

        // Save the snapshot returned by the backend
        if (data.pagination?.snapshotMaxId !== undefined) {
            feedSnapshotMaxId = data.pagination.snapshotMaxId;
        }

        const newPosts = data.posts || [];

        const existingIds = new Set(
            posts.map(post => String(post.id))
        );

        const uniquePosts = newPosts.filter(
            post => !existingIds.has(String(post.id))
        );

        // Preserve backend randomized order
        const startIndex = posts.length;

        posts = [...posts, ...uniquePosts];

        window.campusPosts = posts;

        hasMorePosts = Boolean(data.pagination?.hasMore);
        currentPage++;

        renderPosts(startIndex);
        setupPostsObserver();

        if (posts.length === 0) {
            postsContainer.innerHTML =
                "<p>No posts yet. Be the first to share something!</p>";
        }

    } catch (error) {
        console.error("Load posts error:", error);

        if (posts.length === 0) {
            postsContainer.innerHTML =
                "<p>Unable to load posts. Please refresh the page.</p>";
        }

    } finally {
        isLoadingPosts = false;
    }
}

// RENDER FEED
function renderPosts(startIndex = 0) {
    if (startIndex === 0) {
        postsContainer.innerHTML = "";
    }

    if (posts.length === 0) {
        postsContainer.innerHTML =
            "<p>No posts yet. Be the first to share something!</p>";
        return;
    }

    posts.forEach((post, index) => {
    if (index < startIndex) return;

        const card = document.createElement("article");
        card.className = "post-card";

        // HEADER
        const header = document.createElement("div");
        header.className = "post-header";

        const user = document.createElement("div");
        user.className = "post-user";

        const avatar = document.createElement("div");
        avatar.className = "post-avatar";

        const profileImage = post.user?.profile?.profileImage;

const img = document.createElement("img");

img.src = profileImage
    ? campusImageUrl(profileImage)
    : campusAvatarDataUrl(post.user?.name);

img.alt = `${post.user?.name || "User"} profile picture`;

img.onerror = () => {
    img.src = campusAvatarDataUrl(post.user?.name);
};

avatar.appendChild(img);

        const userInfo = document.createElement("div");

        const name = document.createElement("h4");
        name.textContent = post.user?.name || "Campus User";

        const date = document.createElement("p");
        date.textContent = new Date(post.createdAt).toLocaleString();

        userInfo.append(name, date);

// OPEN PUBLIC PROFILE WHEN AVATAR OR NAME IS CLICKED
const openProfile = () => {
    if (window.openPublicProfile) {
        window.openPublicProfile(post.userId);
    } else {
        console.error("Public profile function is unavailable.");
    }
};

avatar.style.cursor = "pointer";
name.style.cursor = "pointer";

avatar.addEventListener("click", openProfile);
name.addEventListener("click", openProfile);

user.append(avatar, userInfo);
header.appendChild(user);

// FOLLOW BUTTON
if (
    currentUser &&
    Number(currentUser.id) !== Number(post.userId)
) {
    const followButton = document.createElement("button");

    followButton.type = "button";
    followButton.className = "post-follow-button";

    let isFollowing = Boolean(post.isFollowing);

    const updateFollowButton = () => {
        followButton.textContent = isFollowing ? "Following" : "Follow";
        followButton.classList.toggle("following", isFollowing);
    };

    updateFollowButton();

    followButton.addEventListener("click", async () => {
        followButton.disabled = true;

        try {
            const response = await fetch(
                `${API_BASE_URL}/follows/${post.userId}/toggle`,
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${token()}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to update follow status.");
            }

            isFollowing = data.following;
            post.isFollowing = isFollowing;

            updateFollowButton();

        } catch (error) {
            console.error("Follow error:", error);
            alert(error.message);
        } finally {
            followButton.disabled = false;
        }
    });

    header.appendChild(followButton);
}
        // DELETE BUTTON
        if (currentUser && Number(currentUser.id) === Number(post.userId)) {

            const deleteButton = document.createElement("button");
            deleteButton.className = "post-more";
            deleteButton.type = "button";
            deleteButton.textContent = "Delete";

            deleteButton.addEventListener("click", () => {
                deletePost(post.id);
            });

            header.appendChild(deleteButton);
        }

        card.appendChild(header);

        // POST IMAGE
        // POST IMAGE OR VIDEO
if (post.image) {

    if (post.mediaType === "VIDEO") {

        const video = document.createElement("video");

        video.className = "post-video";
        video.src = imageUrl(post.image);
        video.controls = true;
        video.playsInline = true;
        video.preload = "metadata";
        video.loop = true;

        card.appendChild(video);

    } else {

        const image = document.createElement("img");

        image.className = "post-image";
        image.src = imageUrl(post.image);
        image.alt = "Campus post";
        image.loading = "lazy";

        card.appendChild(image);
    }
}

        // POST CAPTION
        const content = document.createElement("div");
        content.className = "post-content";

        if (post.caption) {
            const caption = document.createElement("p");
            caption.className = "post-caption";
            caption.textContent = post.caption;

            content.appendChild(caption);
        }

        card.appendChild(content);

        // LIKE AND COMMENT COUNTS
        const interactionStats = document.createElement("div");
        interactionStats.className = "post-interaction-stats";

        const likeCount = document.createElement("span");
        likeCount.className = "post-like-count";
        likeCount.textContent = `${post.likeCount || 0} likes`;

        const commentCount = document.createElement("span");
        commentCount.className = "post-comment-count";
        commentCount.textContent = `${post.commentCount || 0} comments`;

        const shareCount = document.createElement("span");
shareCount.className = "post-share-count";
shareCount.textContent = `${post.shareCount || 0} shares`;

interactionStats.append(likeCount, commentCount, shareCount);
        card.appendChild(interactionStats);

        // ACTION BUTTONS
        const actions = document.createElement("div");
        actions.className = "post-feed-actions";

        // LIKE BUTTON
        const likeButton = document.createElement("button");
        likeButton.type = "button";
        likeButton.className = "post-feed-like";

        let isLiked = Boolean(post.isLiked);

        function updateLikeButton() {

            likeButton.innerHTML = `
                <i data-lucide="heart"></i>
                <span>${isLiked ? "Liked" : "Like"}</span>
            `;

            likeButton.classList.toggle("liked", isLiked);
        }

        updateLikeButton();

        likeButton.addEventListener("click", async () => {

            likeButton.disabled = true;

            try {

                const response = await fetch(
                    `${API_BASE_URL}/interactions/posts/${post.id}/like`,
                    {
                        method: "POST",
                        headers: {
                            Authorization: `Bearer ${token()}`
                        }
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || "Unable to update like.");
                }

                isLiked = data.liked;

                post.isLiked = isLiked;
                post.likeCount = data.likeCount;

                likeCount.textContent = `${data.likeCount} likes`;

                updateLikeButton();

                if (window.lucide) lucide.createIcons();

            } catch (error) {

                console.error("Home like error:", error);
                alert(error.message);

            } finally {

                likeButton.disabled = false;

            }
        });

        // COMMENT BUTTON
        const commentButton = document.createElement("button");
        commentButton.type = "button";
        commentButton.className = "post-feed-comment";

        commentButton.innerHTML = `
            <i data-lucide="message-circle"></i>
            <span>Comment</span>
        `;

        commentButton.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (window.openPostViewer) {
        window.openPostViewer(post.id);
    }
});

        // SHARE BUTTON
const shareButton = document.createElement("button");
shareButton.type = "button";
shareButton.className = "post-feed-share";

shareButton.innerHTML = `
    <i data-lucide="send"></i>
    <span class="share-count">${Number(post.shareCount || 0)}</span>
`;

shareButton.addEventListener("click", () => {
    if (window.Chat && typeof window.Chat.openSharePost === "function") {
        window.Chat.openSharePost(post.id);
    } else {
        alert("Post sharing is not available yet.");
    }
});

actions.append(likeButton, commentButton, shareButton);
card.appendChild(actions);

        // OPEN IMAGE VIEWER OR REELS
card.addEventListener("click", event => {

    // Keep buttons and profile links working
    if (event.target.closest("button, a, .post-user")) {
        return;
    }

    if (post.mediaType === "VIDEO") {
        if (window.openReels) {
            window.openReels(post.id);
        }
    } else {
        if (window.openPostViewer) {
            window.openPostViewer(post.id);
        }
    }

});

        postsContainer.appendChild(card);

    });

    if (window.lucide) lucide.createIcons();

    document.dispatchEvent(new Event("campusPostsUpdated"));
}

// CREATE POST
postForm?.addEventListener("submit", async event => {
    event.preventDefault();

    if (!token()) {
        alert("Please log in to publish a post.");
        return;
    }

    if (!selectedImage) {
        alert("Please select an image or video.");
        return;
    }

    const formData = new FormData();
    formData.append("image", selectedImage);
    formData.append("caption", captionInput.value.trim());

    try {
        publishPostBtn.disabled = true;
        publishPostBtn.textContent = "Publishing...";

        const response = await fetch(`${API_BASE_URL}/posts`, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token()}`
            },
            body: formData
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to publish post.");
        }

        closeModal();
        await loadPosts(true);

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    } catch (error) {
        console.error("Create post error:", error);
        alert(error.message);
    } finally {
        publishPostBtn.disabled = false;
        publishPostBtn.textContent = "Publish";
    }
});


// INFINITE SCROLL OBSERVER
function setupPostsObserver() {
    postsObserver?.disconnect();

    postsContainer
        .querySelector("#postsLoadingSentinel")
        ?.remove();

    if (!hasMorePosts) return;

    const sentinel = document.createElement("div");
    sentinel.id = "postsLoadingSentinel";
    sentinel.style.height = "20px";
    sentinel.style.width = "100%";

    postsContainer.appendChild(sentinel);

    postsObserver = new IntersectionObserver(
        entries => {
            if (
                entries[0].isIntersecting &&
                hasMorePosts &&
                !isLoadingPosts
            ) {
                loadPosts();
            }
        },
        {
            root: null,
            rootMargin: "500px",
            threshold: 0
        }
    );

    postsObserver.observe(sentinel);
}

    
// DELETE OWN POST
async function deletePost(postId) {
    if (!confirm("Are you sure you want to delete this post?")) return;

    try {
        const response = await fetch(
            `${API_BASE_URL}/posts/${postId}`,
            {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token()}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to delete post.");
        }

        await loadPosts(true);

    } catch (error) {
        console.error("Delete post error:", error);
        alert(error.message);
    }
}

// INITIAL LOAD
if (token()) {
    loadPosts(true);
} else {
    postsContainer.innerHTML =
        "<p>Please log in to view campus posts.</p>";
}

});
