import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
    title: "FAQ | Protonixs Journal",
    description: "Frequently asked questions about Protonixs Journal.",
    path: "/faq",
    noIndex: true,
});

export default function FaqLayout({ children }) {
    return children;
}
