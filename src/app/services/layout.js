import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
    title: "Services | Protonixs Journal",
    description: "Services from Protonixs, publisher of Protonixs Journal.",
    path: "/services",
    noIndex: true,
});

export default function ServicesLayout({ children }) {
    return children;
}
