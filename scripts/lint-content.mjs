import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const indexPath = path.join(root, "src/data/blog/index.js");
const articleRoot = path.join(root, "Articles");
const indexSrc = fs.readFileSync(indexPath, "utf8");
const stopWords = new Set([
    "a", "an", "the", "and", "or", "for", "to", "of", "in", "on", "with", "from", "by",
    "how", "i", "my", "that", "this", "is", "it", "only", "using", "built",
]);
const banned = [
    { label: "[Your Name]", test: (text) => text.includes("[Your Name]") },
    { label: "[Your ", test: (text) => text.includes("[Your ") },
    { label: "SEO Title:", test: (text) => /seo title:/i.test(text) },
    { label: "Meta description:", test: (text) => /meta description:/i.test(text) },
    { label: "URL slug:", test: (text) => /url slug:/i.test(text) },
    { label: "Suggested URL Slug", test: (text) => /suggested url slug/i.test(text) },
    { label: "Final Output", test: (text) => text.includes("Final Output") },
    { label: "Optimised Article Title", test: (text) => /optimised article title/i.test(text) },
    { label: "Primary and Secondary Keywords", test: (text) => /primary and secondary keywords/i.test(text) },
    { label: "Secondary keywords:", test: (text) => /secondary keywords:/i.test(text) },
    { label: "TODO", test: (text) => /\bTODO\b/.test(text) },
    { label: "lorem ipsum", test: (text) => /lorem ipsum/i.test(text) },
    { label: "api.repcloud.net", test: (text) => text.includes("api.repcloud.net") },
];

function readArticle(fileName, bodyMarker) {
    const article = fs.readFileSync(path.join(articleRoot, fileName), "utf8");
    if (!bodyMarker) return article.trim();
    const markerIndex = article.indexOf(bodyMarker);
    if (markerIndex === -1) return article.trim();
    return article.slice(markerIndex).trimStart();
}

function parsePosts(source) {
    const posts = [];
    const slugMatches = [...source.matchAll(/slug:\s*"([^"]+)"/g)];
    slugMatches.forEach((match, index) => {
        const start = match.index;
        const end = index + 1 < slugMatches.length ? slugMatches[index + 1].index : source.indexOf("];", start);
        const block = source.slice(start, end);
        const title = (block.match(/title:\s*"([^"]+)"/) || [])[1];
        const fileName = (block.match(/readArticle\("([^"]+)"/) || [])[1];
        const markerMatch = block.match(/readArticle\("[^"]+",\s*"([^"]+)"\)/);
        const published = !/published:\s*false/.test(block);
        if (title && fileName) {
            posts.push({
                slug: match[1],
                title,
                fileName,
                marker: markerMatch ? markerMatch[1] : "",
                published,
            });
        }
    });
    return posts;
}

function isPlaceholderKey(value) {
    const rest = value.slice("ff_live_".length);
    if (!rest) return true;
    if (/^\.+$/.test(rest)) return true;
    if (/^x+(\.\.\.)?$/i.test(rest)) return true;
    if (/^YOUR_API_KEY$/i.test(rest)) return true;
    return false;
}

function keywordsFrom(value) {
    return value
        .toLowerCase()
        .split(/[^a-z0-9]+/)
        .filter((word) => word.length > 2 && !stopWords.has(word));
}

const posts = parsePosts(indexSrc).filter((post) => post.published);
let failed = false;
posts.forEach((post) => {
    const body = readArticle(post.fileName, post.marker);
    banned.forEach((rule) => {
        if (rule.test(body)) {
            failed = true;
            console.error(`${post.fileName}: matched "${rule.label}"`);
        }
    });
    const keyMatches = body.match(/ff_live_[A-Za-z0-9._-]*/g) || [];
    keyMatches.forEach((value) => {
        if (!isPlaceholderKey(value)) {
            failed = true;
            console.error(`${post.fileName}: matched "${value}"`);
        }
    });
    const haystack = body.slice(0, 500).toLowerCase();
    const keys = [...new Set([...keywordsFrom(post.title), ...keywordsFrom(post.slug)])];
    const shared = keys.some((word) => haystack.includes(word));
    if (!shared) {
        console.warn(`${post.fileName}: title/slug keywords missing from the first 500 characters of the body`);
    }
});
if (failed) process.exit(1);
console.log(`lint-content: ${posts.length} published posts passed`);
