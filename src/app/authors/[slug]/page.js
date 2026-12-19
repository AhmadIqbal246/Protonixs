import { notFound } from "next/navigation";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "@/components/layout/Footer";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import PostListing from "@/components/blog/PostListing";
import AuthorCard from "@/components/blog/AuthorCard";
import AuthorSocialLinks from "@/components/blog/AuthorSocialLinks";
import JsonLd from "@/components/seo/JsonLd";
import { authors, getAuthorBySlug, getPostsByAuthor } from "@/data/blog";
import { buildMetadata } from "@/lib/seo/metadata";
import { profilePageSchema } from "@/lib/seo/schemas";
import { AUTHOR_EMAIL, AUTHOR_SHORT_BIO } from "@/config/site";

export const dynamicParams = false;

export function generateStaticParams() {
    return authors.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
    const author = getAuthorBySlug(params.slug);
    if (!author) {
        return { title: "Author Not Found | Protonixs Journal", robots: { index: false, follow: false } };
    }
    return buildMetadata({
        title: `${author.name} | Protonixs Journal`,
        description: AUTHOR_SHORT_BIO,
        path: `/authors/${author.slug}`,
    });
}

export default function AuthorPage({ params }) {
    const author = getAuthorBySlug(params.slug);
    if (!author) notFound();
    return (
        <div className="site-shell">
            <JsonLd data={profilePageSchema(author)} />
            <SiteHeader />
            <main className="site-main editorial-page" id="main-content">
                <Breadcrumbs items={[
                    { name: "Home", path: "/" },
                    { name: "Authors", path: "/authors" },
                    { name: author.name, path: `/authors/${author.slug}` },
                ]} />
                <AuthorCard heading="h1" photoSize={100} priority variant="full" />
                <div className="author-page-actions">
                    <p><a href={`mailto:${author.email || AUTHOR_EMAIL}`}>Email the author</a></p>
                    <AuthorSocialLinks />
                </div>
                <PostListing
                    headingLevel="h2"
                    title={`Articles by ${author.name}`}
                    description="Published articles by this author."
                    posts={getPostsByAuthor(author.slug)}
                />
            </main>
            <Footer />
        </div>
    );
}
