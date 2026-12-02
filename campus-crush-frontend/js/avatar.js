// CAMPUS LIFE DEFAULT AVATAR SYSTEM

window.campusAvatarDataUrl = function (name) {
    const initial = Array.from(
        (name || "User").trim()
    )[0]?.toUpperCase() || "U";

    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg"
             width="200" height="200"
             viewBox="0 0 200 200">
            <rect width="200" height="200" fill="#6C5CE7"/>
            <text x="100" y="105"
                  text-anchor="middle"
                  dominant-baseline="middle"
                  font-family="Arial, sans-serif"
                  font-size="100"
                  font-weight="600"
                  fill="#FFFFFF">
                ${initial}
            </text>
        </svg>
    `;

    return "data:image/svg+xml;charset=UTF-8," +
        encodeURIComponent(svg);
};

window.campusImageUrl = function (path) {
    if (!path) return "";

    return path.startsWith("http")
        ? path
: `https://campuslife-g35b.onrender.com${path}`;
};
