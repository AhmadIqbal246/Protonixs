import { siteConfig } from "./site-config";
import { AUTHOR_NAME, AUTHOR_SLUG } from "@/config/site";

export function organizationSchema() {
    return {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: siteConfig.name,
        legalName: siteConfig.legalName,
        url: siteConfig.url,
        email: siteConfig.email,
        telephone: siteConfig.phone,
        founder: { "@type": "Person", name: AUTHOR_NAME },
        sameAs: siteConfig.sameAs,
        logo: `${siteConfig.url}${siteConfig.logo}`,
    };
}

export function breadcrumbSchema(items) {
    return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            item: `${siteConfig.url}${item.path === "/" ? "" : item.path}`,
        })),
    };
}

export function faqPageSchema(faqs) {
    return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
    };
}

export function websiteSchema() {
    return {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: `${siteConfig.name} Journal`,
        url: siteConfig.url,
        publisher: { "@type": "Organization", name: siteConfig.name },
        potentialAction: {
            "@type": "SearchAction",
            target: `${siteConfig.url}/blog?q={search_term_string}`,
            "query-input": "required name=search_term_string",
        },
    };
}

export function articleSchema(post) {
    const authorName = post.authorName || AUTHOR_NAME;
    const authorSlug = post.author || AUTHOR_SLUG;
    return {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        dateModified: post.updated || post.date,
        articleSection: post.category,
        author: {
            "@type": "Person",
            name: authorName,
            url: `${siteConfig.url}/authors/${authorSlug}`,
        },
        publisher: {
            "@type": "Organization",
            name: "Protonixs",
            logo: { "@type": "ImageObject", url: `${siteConfig.url}${siteConfig.logo}` },
        },
        mainEntityOfPage: `${siteConfig.url}/blog/${post.slug}`,
        image: `${siteConfig.url}/blog/${post.slug}/opengraph-image`,
    };
}

export function globalSchemas() {
    return [organizationSchema(), websiteSchema()];
}
