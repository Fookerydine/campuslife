const fs = require("fs");
const path = require("path");

const root = __dirname;
const output = path.join(root, "www");

const folders = ["css", "js", "pages", "images", "assets"];

if (fs.existsSync(output)) {
    fs.rmSync(output, { recursive: true, force: true });
}

fs.mkdirSync(output, { recursive: true });

// Copy main HTML file
fs.copyFileSync(
    path.join(root, "index.html"),
    path.join(output, "index.html")
);

// Copy frontend folders
folders.forEach(folder => {
    const source = path.join(root, folder);

    if (fs.existsSync(source)) {
        fs.cpSync(source, path.join(output, folder), {
            recursive: true
        });
    }
});

console.log("Campus Life frontend prepared successfully.");
