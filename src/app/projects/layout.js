import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
    title: "Projects | Protonixs Journal",
    description: "Project archive for Protonixs Journal.",
    path: "/projects",
    noIndex: true,
});

export default function ProjectsLayout({ children }) {
    return children;
}
