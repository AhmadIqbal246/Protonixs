import { getAllPosts } from "@/data/blog";
import PostListing from "@/components/blog/PostListing";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "@/components/layout/Footer";

export default function HomePage() {
    return (
        <div className="site-shell">
            <SiteHeader />
            <main className="site-main" id="main-content">
                <PostListing
                    title="Ideas and notes from Protonixs"
                    description="Articles about AI tools, web development, and technology, written from the work we do."
                    posts={getAllPosts()}
                    threeColumn
                />
            </main>
            <Footer />
        </div>
    );
}
