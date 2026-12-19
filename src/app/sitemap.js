import { siteConfig } from "@/lib/seo/site-config";
import {
    authors,
    getAllPosts,
    getIndexableTags,
    getNewestPostDate,
    getPostLastModified,
    getPostsByAuthor,
    getPostsByCategory,
    getPostsByTag,
    getPublishedCategories,
} from "@/data/blog";

function toDate(value) {
    return new Date(`${value}T00:00:00Z`);
}

export default function sitemap() {
    const posts = getAllPosts();
    const newest = getNewestPostDate(posts) || "2026-11-26";
    const staticRoutes = [
        ["", newest, "weekly", 1],
        ["/blog", newest, "weekly", 0.8],
        ["/about", newest, "monthly", 0.6],
        ["/contact", newest, "monthly", 0.5],
        ["/privacy", newest, "monthly", 0.4],
        ["/terms", newest, "monthly", 0.4],
        ["/disclaimer", newest, "monthly", 0.4],
        ["/cookies", newest, "monthly", 0.4],
        ["/affiliate-disclosure", newest, "monthly", 0.4],
        ["/authors", newest, "monthly", 0.5],
    ];
    const staticEntries = staticRoutes.map(([route, lastModified, changeFrequency, priority]) => ({
        url: `${siteConfig.url}${route}`,
        lastModified: toDate(lastModified),
        changeFrequency,
        priority,
    }));
    const categoryEntries = getPublishedCategories().map(({ slug }) => ({
        url: `${siteConfig.url}/category/${slug}`,
        lastModified: toDate(getNewestPostDate(getPostsByCategory(slug)) || newest),
        changeFrequency: "weekly",
        priority: 0.6,
    }));
    const authorEntries = authors.map(({ slug }) => ({
        url: `${siteConfig.url}/authors/${slug}`,
        lastModified: toDate(getNewestPostDate(getPostsByAuthor(slug)) || newest),
        changeFrequency: "monthly",
        priority: 0.5,
    }));
    const tagEntries = getIndexableTags().map(({ slug }) => ({
        url: `${siteConfig.url}/tag/${slug}`,
        lastModified: toDate(getNewestPostDate(getPostsByTag(slug)) || newest),
        changeFrequency: "monthly",
        priority: 0.4,
    }));
    const articleEntries = posts.map((post) => ({
        url: `${siteConfig.url}/blog/${post.slug}`,
        lastModified: toDate(getPostLastModified(post)),
        changeFrequency: "monthly",
        priority: 0.8,
    }));
    return [...staticEntries, ...categoryEntries, ...authorEntries, ...tagEntries, ...articleEntries];
}
