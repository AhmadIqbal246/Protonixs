import Navbar from "@/components/layout/Navbar";
import { getPublishedCategories } from "@/data/blog";

export default function SiteHeader() {
    const categories = getPublishedCategories().map((category) => ({
        name: category.name,
        href: `/category/${category.slug}`,
    }));
    return <Navbar categories={categories} />;
}
