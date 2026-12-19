import { notFound } from "next/navigation";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "@/components/layout/Footer";
import PostListing from "@/components/blog/PostListing";
import { getAllPosts } from "@/data/blog";
import { buildMetadata } from "@/lib/seo/metadata";

const pageSize = 8;

export async function generateMetadata({ searchParams = {} }) {
    const query = typeof searchParams.q === "string" ? searchParams.q.trim() : "";
    const page = Math.max(1, Number.parseInt(searchParams.page, 10) || 1);
    if (query) {
        return buildMetadata({
            title: `Search: ${query} | Protonixs Journal`,
            description: `Search results for ${query} on Protonixs Journal.`,
            path: `/blog?q=${encodeURIComponent(query)}${page > 1 ? `&page=${page}` : ""}`,
            noIndex: true,
        });
    }
    if (page > 1) {
        return buildMetadata({
            title: `Articles, page ${page} | Protonixs Journal`,
            description: `Page ${page} of articles on AI tools, web development, and technology.`,
            path: `/blog?page=${page}`,
            noIndex: true,
        });
    }
    return buildMetadata({
        title: "Articles | Protonixs Journal",
        description: "Browse articles on AI tools, web development, and technology.",
        path: "/blog",
    });
}

export default function BlogPage({ searchParams = {} }) {
    const query = typeof searchParams.q === "string" ? searchParams.q.trim() : "";
    const page = Math.max(1, Number.parseInt(searchParams.page, 10) || 1);
    const normalizedQuery = query.toLowerCase();
    const filteredPosts = getAllPosts().filter((post) => {
        const searchable = `${post.title} ${post.description} ${(post.tags || []).join(" ")}`.toLowerCase();
        return searchable.includes(normalizedQuery);
    });
    const pageCount = Math.max(1, Math.ceil(filteredPosts.length / pageSize));
    if (filteredPosts.length && page > pageCount) notFound();
    return (
        <div className="site-shell">
            <SiteHeader />
            <main className="site-main" id="main-content">
                <PostListing
                    title={query ? `Search: ${query}` : "All articles"}
                    description="Browse notes and guides on AI tools, web development, and technology."
                    posts={filteredPosts.slice((page - 1) * pageSize, page * pageSize)}
                    query={query}
                    currentPage={page}
                    pageCount={pageCount}
                    basePath="/blog"
                />
            </main>
            <Footer />
        </div>
    );
}
