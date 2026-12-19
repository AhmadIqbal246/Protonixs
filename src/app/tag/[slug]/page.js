import { notFound } from "next/navigation";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "@/components/layout/Footer";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import PostListing from "@/components/blog/PostListing";
import { getAllTags, getPostsByTag } from "@/data/blog";
import { buildMetadata } from "@/lib/seo/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
    return getAllTags().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
    const tag = getAllTags().find((item) => item.slug === params.slug);
    if (!tag) {
        return { title: "Tag Not Found | Protonixs Journal", robots: { index: false, follow: false } };
    }
    const posts = getPostsByTag(tag.slug);
    return buildMetadata({
        title: `${tag.name} Articles | Protonixs Journal`,
        description: `Articles tagged ${tag.name} on Protonixs Journal.`,
        path: `/tag/${tag.slug}`,
        noIndex: posts.length < 3,
        follow: true,
    });
}

export default function TagPage({ params }) {
    const tag = getAllTags().find((item) => item.slug === params.slug);
    if (!tag) notFound();
    const posts = getPostsByTag(tag.slug);
    return (
        <div className="site-shell">
            <SiteHeader />
            <main className="site-main" id="main-content">
                <Breadcrumbs items={[
                    { name: "Home", path: "/" },
                    { name: "Articles", path: "/blog" },
                    { name: `Tag: ${tag.name}`, path: `/tag/${tag.slug}` },
                ]} />
                <PostListing
                    title={`Articles tagged “${tag.name}”`}
                    description={`Browse published articles tagged ${tag.name}.`}
                    posts={posts}
                    basePath={`/tag/${tag.slug}`}
                />
            </main>
            <Footer />
        </div>
    );
}
