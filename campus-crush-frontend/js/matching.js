document.addEventListener("DOMContentLoaded", () => {

// =========================================
// ELEMENTS
// =========================================

const matchingPage = document.getElementById("matchingPage");

const discoverSection = document.getElementById("discoverSection");
const matchesSection = document.getElementById("matchesSection");
const requestsSection = document.getElementById("requestsSection");
const requestsGrid = document.getElementById("requestsGrid");
const noRequestsFound = document.getElementById("noRequestsFound");
const requestCount = document.getElementById("requestCount");

const discoveryGrid = document.getElementById("studentDiscoveryGrid");
const matchesGrid = document.getElementById("matchesGrid");

const recommendationsGrid = document.getElementById("recommendationsGrid");
const noRecommendationsFound = document.getElementById("noRecommendationsFound");
const refreshRecommendations = document.getElementById("refreshRecommendations");

const noStudentsFound = document.getElementById("noStudentsFound");
const noMatchesFound = document.getElementById("noMatchesFound");

const studentSearch = document.getElementById("studentSearch");
const collegeFilter = document.getElementById("collegeFilter");

const matchCount = document.getElementById("matchCount");

const matchingTabs = document.querySelectorAll(".matching-tab");

if (!matchingPage) {
    console.error("Matching page not found.");
    return;
}

// =========================================
// DEMO STUDENT DATA
// =========================================

const defaultStudents = [
    {
        id: 1,
        name: "Aarav Sharma",
        college: "Delhi University",
        course: "B.Com",
        year: "2nd Year",
        bio: "Interested in business, technology and entrepreneurship.",
        interests: ["Business", "Startups", "Technology"],
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600"
    },
    {
        id: 2,
        name: "Ananya Verma",
        college: "Delhi University",
        course: "BBA",
        year: "1st Year",
        bio: "Enjoys creative projects, learning and campus activities.",
        interests: ["Art", "Music", "Reading"],
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600"
    },
    {
        id: 3,
        name: "Rohan Mehta",
        college: "Amity University",
        course: "BCA",
        year: "2nd Year",
        bio: "Interested in coding, AI and building useful products.",
        interests: ["Coding", "AI", "Gaming"],
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600"
    },
    {
        id: 4,
        name: "Priya Kapoor",
        college: "Amity University",
        course: "B.Com",
        year: "1st Year",
        bio: "Likes exploring new ideas and participating in events.",
        interests: ["Travel", "Business", "Photography"],
        image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600"
    },
    {
        id: 5,
        name: "Kabir Malhotra",
        college: "Delhi University",
        course: "Economics",
        year: "3rd Year",
        bio: "Interested in finance, economics and sports.",
        interests: ["Finance", "Sports", "Reading"],
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600"
    },
    {
        id: 6,
        name: "Meera Singh",
        college: "IP University",
        course: "BBA",
        year: "2nd Year",
        bio: "Enjoys music, creative work and meeting new people.",
        interests: ["Music", "Art", "Events"],
        image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=600"
    }
];

// =========================================
// LOCAL STORAGE
// =========================================

function loadData(key, fallback) {
    try {
        const saved = localStorage.getItem(key);
        return saved ? JSON.parse(saved) : fallback;
    } catch (error) {
        console.error("Could not load:", key, error);
        return fallback;
    }
}

let students = [];
let likedStudents = loadData("campusLikedStudents", []);
let passedStudents = loadData("campusPassedStudents", []);
let matches = loadData("campusMatches", []);

function saveData() {
    localStorage.setItem("campusLikedStudents", JSON.stringify(likedStudents));
    localStorage.setItem("campusPassedStudents", JSON.stringify(passedStudents));
    localStorage.setItem("campusMatches", JSON.stringify(matches));
}

async function loadStudents() {
    try {
        const token = sessionStorage.getItem("campusToken");

        const response = await fetch(
            "https://campuslife-g35b.onrender.com/api/profiles/search?q=",
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Failed to load students");
        }

        students = data.users.map(user => ({
    id: user.id,
    name: user.name,
    college: user.college?.name || user.college || "College not available",
    course: user.profile?.course || user.course || "Course not available",
    year: "",
    bio: "",
    interests: [],
    image: user.profile?.profileImage || user.profileImage || ""
}));

        populateCollegeFilter();
        renderStudents();

        console.log("Verified students loaded:", students);

    } catch (error) {
        console.error("Discover loading error:", error);
        discoveryGrid.innerHTML = "<p>Unable to load students. Please try again.</p>";
    }
}

// =========================================
// CONNECTION RECOMMENDATIONS
// =========================================

async function loadRecommendations() {
    try {
        recommendationsGrid.innerHTML = "<p>Loading recommendations...</p>";
        noRecommendationsFound.style.display = "none";

        const token = sessionStorage.getItem("campusToken");

        const response = await fetch(
            "https://campuslife-g35b.onrender.com/api/connections/recommendations",
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Failed to load recommendations.");
        }

        const recommendations = data.recommendations || [];

        recommendationsGrid.innerHTML = "";

        noRecommendationsFound.style.display =
            recommendations.length === 0 ? "block" : "none";

        recommendations.forEach(student => {
            const card = document.createElement("article");
            card.className = "student-card";

            const imageUrl = student.profile?.profileImage
                ? campusImageUrl(student.profile.profileImage)
                : campusAvatarDataUrl(student.name);

            const reasons = [];

            if (student.sameCollege) {
                reasons.push("Same college");
            }

            if (student.sharedInterests > 0) {
                reasons.push(
                    `${student.sharedInterests} shared interest${student.sharedInterests > 1 ? "s" : ""}`
                );
            }

            card.innerHTML = `
                <div class="student-card-info">
                    <img
    src="${imageUrl}"
    alt="Profile photo"
    class="request-avatar"
    onerror="this.onerror=null; this.src=campusAvatarDataUrl('Student');"
>

                    <h3>${escapeHTML(student.name || "Student")}</h3>

                    <p>${escapeHTML(student.college?.name || "College not available")}</p>

                    <p>${escapeHTML(student.profile?.course || "Course not available")}</p>

                    <small>${escapeHTML(reasons.join(" · ") || "Suggested student")}</small>
                </div>

                <div class="request-actions">
                    <button
                        class="accept-request"
                        data-recommendation-connect="${student.id}"
                    >
                        Connect
                    </button>
                </div>
            `;

            recommendationsGrid.appendChild(card);
        });

    } catch (error) {
        console.error("Recommendations error:", error);

        recommendationsGrid.innerHTML =
            "<p>Unable to load recommendations. Please try again.</p>";
    }
}

refreshRecommendations.addEventListener("click", loadRecommendations);

// =========================================
// COLLEGE FILTER
// =========================================

function populateCollegeFilter() {

    const colleges = [...new Set(
        students.map(student => student.college)
    )];

    collegeFilter.innerHTML = '<option value="all">All Colleges</option>';

    colleges.forEach(college => {

        const option = document.createElement("option");

        option.value = college;
        option.textContent = college;

        collegeFilter.appendChild(option);

    });

}

// =========================================
// HTML ESCAPING
// =========================================

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);

}

// =========================================
// RENDER STUDENT CARDS
// =========================================

function renderStudents() {

    const searchTerm = studentSearch.value.trim().toLowerCase();
    const selectedCollege = collegeFilter.value;

    const filteredStudents = students.filter(student => {

        const alreadyPassed = passedStudents.includes(student.id);

        const matchesSearch =
            student.name.toLowerCase().includes(searchTerm) ||
            student.college.toLowerCase().includes(searchTerm) ||
            student.interests.some(interest =>
                interest.toLowerCase().includes(searchTerm)
            );

        const matchesCollege =
            selectedCollege === "all" ||
            student.college === selectedCollege;

        return (
            student.id !== 0 &&
            !alreadyPassed &&
            matchesSearch &&
            matchesCollege
        );

    });

    discoveryGrid.innerHTML = "";

    noStudentsFound.style.display =
        filteredStudents.length === 0 ? "block" : "none";

    filteredStudents.forEach(student => {

        const card = document.createElement("article");

        card.className = "student-card";

        card.innerHTML = `
    <div class="request-profile">
        <img
            src="${
    student.image
        ? (student.image.startsWith("http")
            ? student.image
            : `https://campuslife-g35b.onrender.com${student.image}`)
        : campusAvatarDataUrl(student.name)
}"
            alt="Profile photo"
            class="request-avatar"
        >
    </div>

    <div class="student-card-info">
        <h3>${escapeHTML(student.name || "Student")}</h3>
        <p>${escapeHTML(student.college || "College not available")}</p>
        <p>${escapeHTML(student.course || "Course not available")}</p>
    </div>

    <div class="request-actions">
        <button class="pass-btn" data-action="pass" data-id="${student.id}">
            Pass
        </button>

        <button class="accept-request" data-action="like" data-id="${student.id}">
            Connect
        </button>
    </div>
`;

        discoveryGrid.appendChild(card);

    });

}

// =========================================
// RENDER MATCHES
// =========================================

async function renderMatches() {
    try {
        const response = await fetch(
            "https://campuslife-g35b.onrender.com/api/connections/accepted",
            {
                headers: {
                    Authorization: `Bearer ${sessionStorage.getItem("campusToken")}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Failed to load connections");
        }

        const connections = data.connections || [];

        matchCount.textContent = connections.length;
        matchesGrid.innerHTML = "";

        noMatchesFound.style.display =
            connections.length === 0 ? "block" : "none";

        connections.forEach(student => {
            const card = document.createElement("div");
            card.className = "student-card";

            const imageUrl = student.profile?.profileImage
    ? campusImageUrl(student.profile.profileImage)
    : campusAvatarDataUrl(student.name);

            card.innerHTML = `
                <div class="student-card-info">
                    <img
                        src="${imageUrl}"
                        alt="Profile photo"
                        class="request-avatar"
                    >

                    <h3>${student.name || "Student"}</h3>
                    <p>${student.college?.name || "College not available"}</p>
                    <p>${student.profile?.course || "Course not available"}</p>
                    <button
    class="end-connection-btn"
    data-user-id="${student.id}"
>
    End Connection
</button>
                </div>
            `;

            matchesGrid.appendChild(card);
        });

    } catch (error) {
        console.error("Load connections error:", error);
        alert(error.message || "Could not load connections.");
    }
}

// =========================================
// LIKE / PASS
// =========================================

discoveryGrid.addEventListener("click", async event => {
    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const studentId = Number(button.dataset.id);
    const action = button.dataset.action;

    if (action === "pass") {
        if (!passedStudents.includes(studentId)) {
            passedStudents.push(studentId);
        }

        saveData();
        renderStudents();
        return;
    }

    if (action === "like") {
        try {
            button.disabled = true;

            const token = sessionStorage.getItem("campusToken");

            const response = await fetch(
                `https://campuslife-g35b.onrender.com/api/connections/${studentId}`,
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Request failed");
            }

            likedStudents.push(studentId);
            saveData();
            renderStudents();

            alert("Connection request sent!");

        } catch (error) {
            button.disabled = false;
            alert(error.message);
        }
    }
});

// =========================================
// RECOMMENDATION CONNECT BUTTONS
// =========================================

recommendationsGrid.addEventListener("click", async event => {
    const button = event.target.closest("[data-recommendation-connect]");

    if (!button) return;

    const studentId = Number(button.dataset.recommendationConnect);

    try {
        button.disabled = true;
        button.textContent = "Sending...";

        const token = sessionStorage.getItem("campusToken");

        const response = await fetch(
            `https://campuslife-g35b.onrender.com/api/connections/${studentId}`,
            {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Connection request failed.");
        }

        alert("Connection request sent successfully.");

        await loadRecommendations();

    } catch (error) {
        console.error("Recommendation connection error:", error);

        alert(error.message);

        button.disabled = false;
        button.textContent = "Connect";
    }
});

// =========================================
// MATCH TAB NAVIGATION
// =========================================

matchingTabs.forEach(tab => {
    tab.addEventListener("click", () => {
        matchingTabs.forEach(item => item.classList.remove("active"));
        tab.classList.add("active");

        const selectedTab = tab.dataset.tab;

        discoverSection.style.display = "none";
        matchesSection.style.display = "none";
        requestsSection.style.display = "none";

        if (selectedTab === "discover") {
            discoverSection.style.display = "block";
            renderStudents();
        } 
        else if (selectedTab === "matches") {
            matchesSection.style.display = "block";
            renderMatches();
        } 
        else if (selectedTab === "requests") {
            requestsSection.style.display = "block";
            loadIncomingRequests();
        }
    });
});

async function loadIncomingRequests() {
    try {
        const response = await fetch(
            "https://campuslife-g35b.onrender.com/api/connections/incoming",
            {
                headers: {
                    Authorization: `Bearer ${sessionStorage.getItem("campusToken")}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Failed to load requests");
        }

        const requests = data.requests || [];

        requestCount.textContent = requests.length;
        requestsGrid.innerHTML = "";

        noRequestsFound.style.display =
            requests.length === 0 ? "block" : "none";

        requests.forEach(request => {
            const student = request.requester;

            const card = document.createElement("div");
            card.className = "student-card";

            const imageUrl = student.profile?.profileImage
    ? campusImageUrl(student.profile.profileImage)
    : campusAvatarDataUrl(student.name);

card.innerHTML = `
    <div class="request-profile">
        <img
            src="${imageUrl}"
            alt="Profile photo"
            class="request-avatar"
        >
    </div>

    <div class="student-card-info">
        <h3>${escapeHTML(student.name || "Student")}</h3>
        <p>${escapeHTML(student.college?.name || "College not available")}</p>
        <p>${escapeHTML(student.profile?.course || "Course not available")}</p>
    </div>

    <div class="request-actions">
        <button class="accept-request" data-id="${request.id}">
            Accept
        </button>

        <button class="reject-request" data-id="${request.id}">
            Decline
        </button>
    </div>
`;

            requestsGrid.appendChild(card);
        });

    } catch (error) {
        console.error("Incoming requests error:", error);
        alert(error.message || "Could not load incoming requests.");
    }
}

requestsGrid.addEventListener("click", async (event) => {
    const button = event.target.closest(".accept-request, .reject-request");

    if (!button) return;

    const requestId = button.dataset.id;
    const action = button.classList.contains("accept-request")
        ? "ACCEPTED"
        : "REJECTED";

    try {
        button.disabled = true;

        const response = await fetch(
            `https://campuslife-g35b.onrender.com/api/connections/${requestId}/respond`,
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${sessionStorage.getItem("campusToken")}`
                },
                body: JSON.stringify({ action })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Could not update request");
        }

        await loadIncomingRequests();

    } catch (error) {
        console.error("Request response error:", error);
        alert(error.message || "Something went wrong.");

        button.disabled = false;
    }
});

// =========================================
// SEARCH AND FILTER
// =========================================

studentSearch.addEventListener("input", renderStudents);

collegeFilter.addEventListener("change", renderStudents);

// =========================================
// MATCH CARD VIEW
// =========================================

matchesGrid.addEventListener("click", event => {

    const button = event.target.closest('[data-action="view-match"]');

    if (!button) return;

    const studentId = Number(button.dataset.id);

    const student = students.find(item =>
        item.id === studentId
    );

    if (!student) return;

    alert(
        `${student.name}\n\n` +
        `${student.college}\n` +
        `${student.course}\n\n` +
        `${student.bio}`
    );

});

// END CONNECTION

matchesGrid.addEventListener("click", async event => {
    const button = event.target.closest(".end-connection-btn");

    if (!button) return;

    const userId = Number(button.dataset.userId);

    const confirmed = confirm(
        "Are you sure you want to end this connection?"
    );

    if (!confirmed) return;

    try {
        button.disabled = true;
        button.textContent = "Ending...";

        const response = await fetch(
            `https://campuslife-g35b.onrender.com/api/connections/${userId}`,
            {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${sessionStorage.getItem("campusToken")}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to end connection.");
        }

        alert("Connection ended successfully.");

        await renderMatches();

    } catch (error) {
        console.error("End connection error:", error);
        alert(error.message || "Unable to end connection.");

        button.disabled = false;
        button.textContent = "End Connection";
    }
});

// =========================================
// NAVIGATION
// =========================================

document.querySelectorAll('[data-page="matching"]')
    .forEach(link => {

        link.addEventListener("click", event => {

            event.preventDefault();

            if (typeof window.showAppPage === "function") {
                window.showAppPage("matching");
            }

            renderStudents();
            renderMatches();

        });

    });

// =========================================
// INITIALIZATION
// =========================================


renderMatches();
loadStudents();
loadRecommendations();
loadIncomingRequests();

console.log("Matching module initialized successfully.");

});
