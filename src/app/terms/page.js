import EditorialPage from "@/components/pages/EditorialPage";
import { buildMetadata } from "@/lib/seo/metadata";
import { siteConfig } from "@/lib/seo/site-config";
import { TERMS_EFFECTIVE_DATE } from "@/config/site";

function formatPolicyDate(value) {
    return new Intl.DateTimeFormat("en", { dateStyle: "long", timeZone: "UTC" })
        .format(new Date(`${value}T00:00:00Z`));
}

export const metadata = buildMetadata({
    title: "Terms and Conditions | Protonixs Journal",
    description: "Terms that apply when you access and use Protonixs Journal.",
    path: "/terms",
});

export default function TermsPage() {
    return (
        <EditorialPage title="Terms and Conditions" path="/terms">
            <p>Effective date: {formatPolicyDate(TERMS_EFFECTIVE_DATE)}</p>
            <p>
                By using Protonixs Journal, you agree to these terms. If you do not agree,
                please stop using the site.
            </p>
            <h2>Site material</h2>
            <p>
                Articles and other materials are provided for general information. Unless a
                page says otherwise, the site and its materials are owned by or licensed to
                {` ${siteConfig.legalName}`}. You may link to public pages. Do not republish
                an article in full without written permission.
            </p>
            <h2>Acceptable use</h2>
            <p>
                Do not interfere with the site, attempt unauthorized access, submit unlawful
                material, or use the contact form to send spam or harmful files.
            </p>
            <h2>External services and links</h2>
            <p>
                The site may link to third-party services and documentation. We do not
                control those sites and are not responsible for their content, availability,
                or privacy practices.
            </p>
            <h2>Governing law</h2>
            <p>
                These terms are governed by the laws of Pakistan. The courts of Lahore have
                exclusive jurisdiction over disputes arising from use of this site.
            </p>
            <h2>Limitation of liability</h2>
            <p>
                Protonixs Journal is provided as-is. To the fullest extent permitted by law,
                Protonixs is not liable for any loss arising from use of the site, reliance
                on an article, or interruption of access. Nothing in these terms limits
                liability that cannot be limited under applicable law.
            </p>
            <h2>Changes and contact</h2>
            <p>
                We may update the site or these terms. Questions about these terms can be sent
                to <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
            </p>
        </EditorialPage>
    );
}
