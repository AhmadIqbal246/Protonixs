import Link from "next/link";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "@/components/layout/Footer";
import { pageMetadata } from "@/lib/seo/metadata";
import { getAllPosts, getPublishedCategories } from "@/data/blog";

export const metadata = pageMetadata.notFound;

export default function NotFound() {
    const latestPosts = getAllPosts().slice(0, 3);
    const categories = getPublishedCategories();
    return (
        <div className="site-shell">
            <SiteHeader />
            <main className="site-main not-found" id="main-content">
                <h1>Page not found</h1>
                <p>The page may have moved or the address may be incorrect. Search the journal or open one of the links below.</p>
                <form action="/blog" className="search-form" method="get" role="search">
                    <label className="sr-only" htmlFor="not-found-search">Search articles</label>
                    <input
                        className="search-input"
                        id="not-found-search"
                        name="q"
                        placeholder="Search articles"
                        type="search"
                    />
                    <button className="button" type="submit">Search</button>
                </form>
                <nav className="not-found-links" aria-label="Helpful links">
                    <Link href="/blog">All articles</Link>
                    {categories.map((category) => (
                        <Link href={`/category/${category.slug}`} key={category.slug}>{category.name}</Link>
                    ))}
                </nav>
                {latestPosts.length ? (
                    <section className="not-found-latest" aria-labelledby="latest-posts-title">
                        <h2 id="latest-posts-title">Latest articles</h2>
                        <ul>
                            {latestPosts.map((post) => (
                                <li key={post.slug}>
                                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                                </li>
                            ))}
                        </ul>
                    </section>
                ) : null}
            </main>
            <Footer />
        </div>
    );
}
