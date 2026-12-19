import { readFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import { getPostBySlug } from "@/data/blog";
import { AUTHOR_NAME } from "@/config/site";

export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Protonixs Journal article";

function escapeXml(value) {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function wrapTitle(title) {
    const words = String(title).split(/\s+/);
    const lines = [];
    let current = "";
    words.forEach((word) => {
        const next = current ? `${current} ${word}` : word;
        if (next.length > 28 && current) {
            lines.push(current);
            current = word;
        } else {
            current = next;
        }
    });
    if (current) lines.push(current);
    return lines.slice(0, 4);
}

async function renderOgImage(title) {
    const logo = await sharp(await readFile(join(process.cwd(), "public/p-logo.png")))
        .resize(64, 64)
        .png()
        .toBuffer();
    const lines = wrapTitle(title);
    const titleSvg = lines.map((line, index) => (
        `<text x="64" y="${250 + index * 68}" font-size="52" font-family="Arial, sans-serif" font-weight="700" fill="#17191c">${escapeXml(line)}</text>`
    )).join("");
    const svg = `
      <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
        <rect width="1200" height="630" fill="#ffffff"/>
        <text x="148" y="106" font-size="28" font-family="Arial, sans-serif" font-weight="700" fill="#1d4ed8">Protonixs Journal</text>
        ${titleSvg}
        <text x="64" y="560" font-size="28" font-family="Arial, sans-serif" fill="#59616c">${escapeXml(AUTHOR_NAME)}</text>
      </svg>
    `;
    const png = await sharp(Buffer.from(svg))
        .composite([{ input: logo, top: 64, left: 64 }])
        .png()
        .toBuffer();
    return new Response(png, { headers: { "Content-Type": "image/png" } });
}

export default async function OpenGraphImage({ params }) {
    const post = getPostBySlug(params.slug);
    if (!post) {
        const logo = await sharp(await readFile(join(process.cwd(), "public/p-logo.png")))
            .resize(280, 280)
            .png()
            .toBuffer();
        const png = await sharp({
            create: { width: 1200, height: 630, channels: 4, background: "#ffffff" },
        })
            .composite([{ input: logo, gravity: "centre" }])
            .png()
            .toBuffer();
        return new Response(png, { headers: { "Content-Type": "image/png" } });
    }
    return renderOgImage(post.title);
}
