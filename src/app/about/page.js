import Link from "next/link";
import EditorialPage from "@/components/pages/EditorialPage";
import { siteConfig } from "@/lib/seo/site-config";
import { AUTHOR_NAME, GITHUB_URL, LINKEDIN_URL } from "@/config/site";

export default function AboutPage() {
    return (
        <EditorialPage
            title="About Protonixs Journal"
            description="A publication from Protonixs about the tools and technologies we work with."
            path="/about"
        >
            <h2>Why this journal exists</h2>
            <p>
                Protonixs Journal covers practical topics in AI tools, web development, and
                technology. Articles are intended to explain a specific problem, show how it
                was investigated, and distinguish tested results from opinion.
            </p>
            <h2>Who publishes it</h2>
            <p>
                The journal is published by Protonixs, a software company based in{" "}
                {siteConfig.address.addressLocality}, {siteConfig.address.addressCountry}.
                Editorial responsibility belongs to the named author shown on each article.
            </p>
            <p>
                Read more about our <Link href="/authors">authors</Link>, or{" "}
                <Link href="/contact">contact us</Link> with a question or correction.
            </p>
            <h2>Who writes this</h2>
            <p>
                {AUTHOR_NAME} is the founder of Protonixs and a full-stack developer based in
                Lahore, Pakistan. He writes the articles on this journal from first-hand
                development work.
                {LINKEDIN_URL ? (
                    <>
                        {" "}
                        <a href={LINKEDIN_URL} rel="noopener noreferrer" target="_blank">LinkedIn</a>
                    </>
                ) : null}
                {GITHUB_URL ? (
                    <>
                        {" "}
                        <a href={GITHUB_URL} rel="noopener noreferrer" target="_blank">GitHub</a>
                    </>
                ) : null}
            </p>
            <h2>Editorial policy</h2>
            <p>
                Articles are based on first-hand development work. AI tools may assist with
                drafting and editing, and every article is reviewed and edited by the author
                before publishing. Corrections can be requested via the{" "}
                <Link href="/contact">contact page</Link>.
            </p>
        </EditorialPage>
    );
}
