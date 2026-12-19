import { readFileSync } from "node:fs";

const baseUrl = (process.env.CHECK_LINKS_BASE_URL || "http://localhost:3000").replace(/\/$/, "");
const sitemapUrl = `${baseUrl}/sitemap.xml`;
const seen = new Set();
const queue = [];
const broken = [];

function decodeHtml(value) {
    return value
        .replace(/&amp;/g, "&")
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">");
}

function toLocalPath(href, fromUrl) {
    try {
        const url = new URL(decodeHtml(href), fromUrl);
        if (url.origin !== new URL(baseUrl).origin && !url.hostname.endsWith("protonixs.com")) return null;
        if (url.protocol !== "http:" && url.protocol !== "https:") return null;
        return `${url.pathname}${url.search}`;
    } catch {
        return null;
    }
}

function enqueue(path) {
    if (!path || seen.has(path)) return;
    seen.add(path);
    queue.push(path);
}

function extractLinks(html, fromUrl) {
    const matches = html.matchAll(/\s(?:href|src)=["']([^"']+)["']/gi);
    for (const match of matches) {
        const path = toLocalPath(match[1], fromUrl);
        if (path) enqueue(path);
    }
}

async function fetchPath(path) {
    const response = await fetch(`${baseUrl}${path}`, { redirect: "manual" });
    const contentType = response.headers.get("content-type") || "";
    const body = contentType.includes("text/html") || contentType.includes("xml") || contentType.includes("text/plain")
        ? await response.text()
        : "";
    return { status: response.status, contentType, body };
}

const sitemap = await fetchPath("/sitemap.xml");
if (sitemap.status !== 200) {
    console.error(`sitemap.xml returned ${sitemap.status}`);
    process.exit(1);
}
enqueue("/");
enqueue("/blog");
enqueue("/feed.xml");
enqueue("/robots.txt");
enqueue("/sitemap.xml");
for (const match of sitemap.body.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const path = toLocalPath(match[1], sitemapUrl);
    if (path) enqueue(path);
}

while (queue.length) {
    const path = queue.shift();
    const result = await fetchPath(path);
    if (result.status !== 200) {
        broken.push({ path, status: result.status });
        continue;
    }
    if (result.contentType.includes("text/html") || result.contentType.includes("xml")) {
        extractLinks(result.body, `${baseUrl}${path}`);
    }
}

if (broken.length) {
    console.error(`Broken internal links: ${broken.length}`);
    broken.forEach((item) => console.error(`${item.status} ${item.path}`));
    process.exit(1);
}

console.log(`check-links: ${seen.size} internal URLs returned 200`);
