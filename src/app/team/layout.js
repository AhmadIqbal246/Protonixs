import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
    title: "Team | Protonixs Journal",
    description: "Team information for Protonixs Journal.",
    path: "/team",
    noIndex: true,
});

export default function TeamLayout({ children }) {
    return children;
}
