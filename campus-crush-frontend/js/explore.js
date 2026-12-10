document.addEventListener("DOMContentLoaded", () => {

    const explorePage = document.getElementById("explorePage");
    const homePage = document.getElementById("pageContent");

    const exploreSearch = document.getElementById("exploreSearch");

    const exploreResults = document.getElementById("exploreResults");
    // Student profile search results
const exploreProfileResults = document.createElement("div");
exploreProfileResults.id = "exploreProfileResults";
exploreProfileResults.className = "explore-profile-results";

exploreResults.parentNode.insertBefore(
    exploreProfileResults,
    exploreResults
);
    const noResults = document.getElementById("noResults");

    const topicButtons = document.querySelectorAll(".topic-btn");

    const postDetailsModal =document.getElementById("postDetailsModal");
    const postDetailsContent =document.getElementById("postDetailsContent");
    const closePostDetails =document.getElementById("closePostDetails");

    // SAVED POSTS ELEMENTS
const savedPage = document.getElementById("savedPage");
const savedPostsContainer = document.getElementById("savedPostsContainer");
const savedEmptyState = document.getElementById("savedEmptyState");

    let selectedTopic = "all";

    // RANDOMIZE EXPLORE POSTS
function shuffleExplorePosts(postList) {
    const shuffled = [...postList];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled;
}


function createExplorePostMedia(post, mode = "grid") {
    const mediaUrl = post.image.startsWith("http")
        ? post.image
        : `https://campuslife-g35b.onrender.com${post.image}`;

    if (post.mediaType === "VIDEO") {
        const video = document.createElement("video");

        video.src = mediaUrl;
        video.loop = true;
        video.playsInline = true;
        video.preload = "metadata";

        if (mode === "grid") {
            video.muted = true;
            video.autoplay = true;
        } else {
            video.controls = true;
            video.autoplay = true;
            video.className = "post-details-video";
        }

        return video;
    }

    const image = document.createElement("img");
    image.src = mediaUrl;
    image.alt = "Campus post";
    image.loading = "lazy";

    if (mode === "details") {
        image.className = "post-details-image";
    }

    return image;
}

    // SHOW EXPLORE PAGE

    function showExplorePage() {
        window.showAppPage("explore");
        displayExplorePosts();
    }


    // SHOW HOME PAGE

    function showHomePage() {
        window.showAppPage("home");
    }

// SHOW SAVED POSTS PAGE

function showSavedPage() {
    window.showAppPage("saved");
    displaySavedPosts();
}

    let exploreSearchRequestId = 0;

async function searchExploreProfiles(query) {

    const requestId = ++exploreSearchRequestId;

    exploreProfileResults.innerHTML = "";

    if (query.length < 2) return;

    const token = localStorage.getItem("campusToken");

    if (!token) return;

    try {

        const response = await fetch(
            `${API_BASE_URL}/profile/search?q=${encodeURIComponent(query)}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to search students.");
        }

        // Ignore outdated search responses
if (requestId !== exploreSearchRequestId) return;

const users = data.users || [];

if (users.length > 0) {
    noResults.style.display = "none";
}

        if (users.length === 0) return;

        const heading = document.createElement("h3");
        heading.className = "explore-section-heading";
        heading.textContent = "People";

        exploreProfileResults.appendChild(heading);

        const profileGrid = document.createElement("div");
        profileGrid.className = "explore-profile-grid";

        users.forEach(user => {

            const profileCard = document.createElement("button");
            profileCard.type = "button";
            profileCard.className = "explore-profile-card";

            const avatar = document.createElement("img");

            const profileImage =
                user.details?.profileImage ||
                user.profileImage ||
                user.avatar;

            avatar.src = profileImage
                ? campusImageUrl(profileImage)
                : campusAvatarDataUrl(user.name || "Student");

            avatar.alt = "Student profile";

            avatar.onerror = () => {
                avatar.src = campusAvatarDataUrl(
                    user.name || "Student"
                );
            };

            const profileName = document.createElement("span");
profileName.className = "explore-profile-name";
profileName.textContent = user.name || "Campus Student";

profileCard.append(avatar, profileName);

            profileCard.addEventListener("click", () => {

                if (window.openPublicProfile) {
                    window.openPublicProfile(user.id);
                }

            });

            profileGrid.appendChild(profileCard);

        });

        exploreProfileResults.appendChild(profileGrid);

    } catch (error) {

        console.error("Explore profile search error:", error);

    }
}

    // DISPLAY EXPLORE POSTS

  function displayExplorePosts() {

    const posts = shuffleExplorePosts(window.campusPosts || []);

    const searchTerm = exploreSearch.value.trim().toLowerCase();

    const filteredPosts = posts.filter(post => {

        const authorName = post.user?.name || "Campus Student";

        const searchableText = [
            authorName,
            post.caption || ""
        ].join(" ").toLowerCase();

        const matchesSearch = searchableText.includes(searchTerm);

        const topicKeywords = {
            all: null,
            events: /event|festival|concert|competition/i,
            academics: /study|exam|class|assignment|academic|lecture/i,
            sports: /sport|cricket|football|basketball|match/i,
            technology: /technology|coding|programming|software|tech/i,
            campus: /campus|college|university|student/i
        };

        const keyword = topicKeywords[selectedTopic];

        const matchesTopic = !keyword || keyword.test(searchableText);

        return matchesSearch && matchesTopic;
    });

    exploreResults.innerHTML = "";

    filteredPosts.forEach(post => {

        const card = document.createElement("article");

        card.className = "explore-card";
        card.dataset.postId = post.id;
        card.style.cursor = "pointer";

        // Display only post media
        if (post.image) {

            const media = createExplorePostMedia(post, "grid");

            card.appendChild(media);

        }

        exploreResults.appendChild(card);

    });

    // Show no-results message only if there are no posts
    // and no profile results.
    const hasProfiles = exploreProfileResults.children.length > 0;

    noResults.style.display =
        filteredPosts.length === 0 && !hasProfiles
            ? "block"
            : "none";
}

// DISPLAY SAVED POSTS

function displaySavedPosts() {

    const posts = window.campusPosts || [];

    const savedPosts = posts.filter(post => post.saved === true);

    savedPostsContainer.innerHTML = "";

    savedEmptyState.style.display =
        savedPosts.length === 0 ? "block" : "none";

    savedPostsContainer.style.display =
        savedPosts.length === 0 ? "none" : "grid";

    savedPosts.forEach(post => {

        const card = document.createElement("article");
        card.className = "saved-post-card";
        card.dataset.postId = post.id;
        card.style.cursor = "pointer";

        if (post.image) {
    const media = createExplorePostMedia(post, "grid");
    card.appendChild(media);
}

        const details = document.createElement("div");
        details.className = "saved-post-details";

        const name = document.createElement("h3");
        name.textContent = post.name || "Campus Student";

        const caption = document.createElement("p");
        caption.textContent = post.caption || "";

        details.append(name, caption);
        card.appendChild(details);

        savedPostsContainer.appendChild(card);

    });

    if (window.lucide) {
        lucide.createIcons();
    }
}
    
exploreResults.addEventListener("click", event => {
    const card = event.target.closest(".explore-card");
    if (!card) return;

    const postId = card.dataset.postId;

    const post = (window.campusPosts || []).find(
        item => String(item.id) === String(postId)
    );

    if (!post) {
        console.error("Explore post not found:", postId);
        return;
    }

    if (post.mediaType === "VIDEO") {
        window.openReels?.(postId);
    } else {
        window.openPostViewer?.(postId);
    }
});

// OPEN SAVED IMAGE OR VIDEO

savedPostsContainer.addEventListener("click", event => {

    const card = event.target.closest(".saved-post-card");

    if (!card) return;

    const postId = card.dataset.postId;

    const post = (window.campusPosts || []).find(
        item => String(item.id) === String(postId)
    );

    if (!post) {
        console.error("Saved post not found:", postId);
        return;
    }

    if (post.mediaType === "VIDEO") {
        window.openReels?.(postId);
    } else {
        window.openPostViewer?.(postId);
    }

});

    // OPEN POST DETAILS

async function openPostDetails(postId) {

    const posts = window.campusPosts || [];

    const post = posts.find(
        item => String(item.id) === String(postId)
    );

    if (!post) {
        console.error("Post not found:", postId);
        return;
    }

    const token = localStorage.getItem("campusToken");

    if (!token) {
        alert("Please log in to interact with posts.");
        return;
    }

    postDetailsContent.innerHTML = "";

    // AUTHOR
    // AUTHOR
const author = document.createElement("div");
author.className = "post-details-author";

const authorAvatar = document.createElement("img");
authorAvatar.className = "post-details-avatar";

const profileImage = post.user?.details?.profileImage;

authorAvatar.src = profileImage
    ? campusImageUrl(profileImage)
    : campusAvatarDataUrl(post.user?.name || "Campus Student");

authorAvatar.alt = `${post.user?.name || "Campus Student"} profile picture`;

authorAvatar.onerror = () => {
    authorAvatar.src = campusAvatarDataUrl(
        post.user?.name || "Campus Student"
    );
};

authorAvatar.style.cursor = "pointer";

authorAvatar.addEventListener("click", () => {
    closePostDetailsModal();

    if (window.openPublicProfile) {
        window.openPublicProfile(post.userId);
    }
});

const authorInfo = document.createElement("div");
authorInfo.className = "post-details-author-info";

const authorName = document.createElement("h3");
authorName.textContent = post.user?.name || "Campus Student";

authorName.style.cursor = "pointer";

authorName.addEventListener("click", () => {
    closePostDetailsModal();

    if (window.openPublicProfile) {
        window.openPublicProfile(post.userId);
    }
});

const college = document.createElement("p");
college.textContent = "Campus Community";

authorInfo.append(authorName, college);
author.append(authorAvatar, authorInfo);

postDetailsContent.appendChild(author);

    // IMAGE
    // IMAGE OR VIDEO
if (post.image) {
    const media = createExplorePostMedia(post, "details");
    postDetailsContent.appendChild(media);
}

    // CAPTION
    const caption = document.createElement("p");
    caption.className = "post-details-caption";
    caption.textContent = post.caption || "";

    postDetailsContent.appendChild(caption);

    // ACTIONS
    const actions = document.createElement("div");
    actions.className = "post-details-actions";

    const likeButton = document.createElement("button");
    likeButton.type = "button";
    likeButton.className = "post-like-button";

    const likeCount = document.createElement("span");

    let currentLikeCount = Number(post.likeCount || 0);
    let isLiked = Boolean(post.isLiked);

    function updateLikeButton() {
        likeButton.innerHTML = `
            <i data-lucide="heart"></i>
            <span>${isLiked ? "Liked" : "Like"}</span>
        `;

        likeButton.classList.toggle("liked", isLiked);
        likeCount.textContent = `${currentLikeCount} likes`;

        if (window.lucide) {
            lucide.createIcons();
        }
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
                        "Authorization": `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to update like.");
            }

            isLiked = data.liked;
            currentLikeCount = data.likeCount;

            post.isLiked = isLiked;
            post.likeCount = currentLikeCount;

            updateLikeButton();

        } catch (error) {
            console.error("Like error:", error);
            alert(error.message);
        } finally {
            likeButton.disabled = false;
        }
    });

    actions.append(likeButton, likeCount);
    postDetailsContent.appendChild(actions);

    // COMMENTS SECTION
    const commentsSection = document.createElement("div");
    commentsSection.className = "post-details-comments";

    const commentsHeading = document.createElement("h3");
    commentsHeading.textContent = `Comments (${post.commentCount || 0})`;

    const commentsList = document.createElement("div");
    commentsList.className = "comments-list";

    // COMMENT FORM
    const commentForm = document.createElement("form");
    commentForm.className = "post-comment-form";

    const commentInput = document.createElement("input");
    commentInput.type = "text";
    commentInput.placeholder = "Write a comment...";
    commentInput.maxLength = 1000;
    commentInput.required = true;

    const commentButton = document.createElement("button");
    commentButton.type = "submit";
    commentButton.textContent = "Post";

    commentForm.append(commentInput, commentButton);

    commentsSection.append(
        commentsHeading,
        commentsList,
        commentForm
    );

    postDetailsContent.appendChild(commentsSection);

    // DISPLAY COMMENTS
    async function loadComments() {

        commentsList.innerHTML = "<p>Loading comments...</p>";

        try {
            const response = await fetch(
                `${API_BASE_URL}/interactions/posts/${post.id}/comments`,
                {
                    headers: {
                        "Authorization": `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to load comments.");
            }

            commentsList.innerHTML = "";

            const comments = data.comments || [];

            commentsHeading.textContent = `Comments (${comments.length})`;
            post.commentCount = comments.length;

            if (comments.length === 0) {
                commentsList.innerHTML = "<p>No comments yet.</p>";
                return;
            }

            comments.forEach(comment => {

                const commentItem = document.createElement("div");
                commentItem.className = "comment-item";

                const name = document.createElement("strong");
                name.textContent = comment.user?.name || "Campus Student";

                const text = document.createElement("p");
                text.textContent = comment.content;

                commentItem.append(name, text);
                commentsList.appendChild(commentItem);

            });

        } catch (error) {
            console.error("Load comments error:", error);
            commentsList.innerHTML = "<p>Unable to load comments.</p>";
        }
    }

    // ADD COMMENT
    commentForm.addEventListener("submit", async event => {

        event.preventDefault();

        const content = commentInput.value.trim();

        if (!content) return;

        commentButton.disabled = true;

        try {
            const response = await fetch(
                `${API_BASE_URL}/interactions/posts/${post.id}/comments`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    },
                    body: JSON.stringify({ content })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to add comment.");
            }

            commentInput.value = "";

            await loadComments();

        } catch (error) {
            console.error("Add comment error:", error);
            alert(error.message);
        } finally {
            commentButton.disabled = false;
        }
    });

    // SHOW MODAL
    postDetailsModal.classList.add("show");
    document.body.style.overflow = "hidden";

    if (window.lucide) {
        lucide.createIcons();
    }

    await loadComments();
}


// CLOSE POST DETAILS

function closePostDetailsModal() {

    postDetailsModal.classList.remove("show");

    document.body.style.overflow = "";

}

closePostDetails.addEventListener("click", closePostDetailsModal);

postDetailsModal.addEventListener("click", event => {

    if (event.target === postDetailsModal) {
        closePostDetailsModal();
    }

});

    // NAVIGATION

    // NAVIGATION

document.addEventListener("click", event => {

    const exploreLink = event.target.closest('[data-page="explore"]');
    const homeLink = event.target.closest('[data-page="home"]');

    if (exploreLink) {
        event.preventDefault();
        showExplorePage();
    }

    if (homeLink) {
        event.preventDefault();
        showHomePage();
    }

});

// SAVED POSTS NAVIGATION

document.querySelectorAll('[data-page="saved"]').forEach(link => {

    link.addEventListener("click", event => {

        event.preventDefault();

        console.log("Saved Posts clicked");

        showSavedPage();

    });

});


    // EXPLORE SEARCH

    let exploreSearchTimer;

exploreSearch.addEventListener("input", () => {

    const query = exploreSearch.value.trim();

    clearTimeout(exploreSearchTimer);

    // Search posts immediately
    displayExplorePosts();

    // Search profiles with a small delay
    exploreSearchTimer = setTimeout(() => {
        searchExploreProfiles(query);
    }, 350);

});


    // TOPIC FILTERS

    topicButtons.forEach(button => {

        button.addEventListener("click", () => {

            topicButtons.forEach(item => {
                item.classList.remove("active");
            });

            button.classList.add("active");

            selectedTopic = button.dataset.topic;

            displayExplorePosts();

        });

    });


    // REFRESH POSTS WHEN THEY CHANGE

    document.addEventListener("campusPostsUpdated", () => {

    if (explorePage.style.display !== "none") {
        displayExplorePosts();
    }

    if (savedPage.style.display !== "none") {
        displaySavedPosts();
    }

});


// Make post details accessible globally
window.openCampusPostDetails = openPostDetails;



// Open shared post if a post ID exists in the URL
const sharedPostId = new URLSearchParams(window.location.search).get("post");

if (sharedPostId) {

    setTimeout(() => {

        const postExists = (window.campusPosts || []).some(
            post => String(post.id) === String(sharedPostId)
        );

        if (postExists) {
            openPostDetails(sharedPostId);
        } else {
            console.log("Shared post not found:", sharedPostId);
            alert("This post could not be found.");
        }

    }, 300);

}

});
