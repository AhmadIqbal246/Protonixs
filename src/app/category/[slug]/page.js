import { notFound } from "next/navigation";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "@/components/layout/Footer";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import PostListing from "@/components/blog/PostListing";
import { getCategoryBySlug, getPostsByCategory, getPublishedCategories } from "@/data/blog";
import { buildMetadata } from "@/lib/seo/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
    return getPublishedCategories().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
    const category = getCategoryBySlug(params.slug);
    const posts = category ? getPostsByCategory(category.slug) : [];
    if (!category || posts.length === 0) {
        return { title: "Category Not Found | Protonixs Journal", robots: { index: false, follow: false } };
    }
    return buildMetadata({
        title: `${category.name} | Protonixs Journal`,
        description: category.description,
        path: `/category/${category.slug}`,
    });
}

export default function CategoryPage({ params }) {
    const category = getCategoryBySlug(params.slug);
    if (!category) notFound();
    const posts = getPostsByCategory(category.slug);
    if (!posts.length) notFound();
    return (
        <div className="site-shell">
            <SiteHeader />
            <main className="site-main" id="main-content">
                <Breadcrumbs items={[
                    { name: "Home", path: "/" },
                    { name: "Articles", path: "/blog" },
                    { name: category.name, path: `/category/${category.slug}` },
                ]} />
                <PostListing
                    title={category.name}
                    description={category.description}
                    posts={posts}
                    basePath={`/category/${category.slug}`}
                />
            </main>
            <Footer />
        </div>
    );
}
