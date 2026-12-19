import { siteConfig } from "./site-config";
import {
    AUTHOR_NAME,
    AUTHOR_PHOTO,
    AUTHOR_ROLE,
    AUTHOR_SLUG,
    GITHUB_URL,
    LINKEDIN_URL,
} from "@/config/site";

export function personSchema() {
    return {
        "@type": "Person",
        name: AUTHOR_NAME,
        jobTitle: AUTHOR_ROLE,
        url: `${siteConfig.url}/authors/${AUTHOR_SLUG}`,
        image: `${siteConfig.url}${AUTHOR_PHOTO}`,
        address: {
            "@type": "PostalAddress",
            addressLocality: "Lahore",
            addressCountry: "PK",
        },
        sameAs: [LINKEDIN_URL, GITHUB_URL].filter(Boolean),
    };
}

export function organizationSchema() {
    return {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: siteConfig.name,
        legalName: siteConfig.legalName,
        url: siteConfig.url,
        email: siteConfig.email,
        telephone: siteConfig.phone,
        founder: personSchema(),
        sameAs: [
            ...[LINKEDIN_URL, GITHUB_URL].filter(Boolean),
            ...siteConfig.sameAs.filter((url) => url !== LINKEDIN_URL && url !== GITHUB_URL),
        ],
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
        publisher: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
        potentialAction: {
            "@type": "SearchAction",
            target: `${siteConfig.url}/blog?q={search_term_string}`,
            "query-input": "required name=search_term_string",
        },
    };
}

export function articleSchema(post) {
    return {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        dateModified: post.updated || post.date,
        articleSection: post.category,
        author: personSchema(),
        publisher: {
            "@type": "Organization",
            name: "Protonixs",
            url: siteConfig.url,
            logo: { "@type": "ImageObject", url: `${siteConfig.url}${siteConfig.logo}` },
        },
        mainEntityOfPage: `${siteConfig.url}/blog/${post.slug}`,
        image: `${siteConfig.url}/blog/${post.slug}/opengraph-image`,
    };
}

export function profilePageSchema() {
    return {
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        url: `${siteConfig.url}/authors/${AUTHOR_SLUG}`,
        mainEntity: personSchema(),
    };
}

export function globalSchemas() {
    return [organizationSchema(), websiteSchema()];
}
