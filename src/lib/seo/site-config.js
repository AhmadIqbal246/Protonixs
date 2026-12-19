import {
    ADSENSE_CLIENT,
    AUTHOR_EMAIL,
    AUTHOR_NAME,
    GITHUB_URL,
    LINKEDIN_URL,
} from "@/config/site";

export { ADSENSE_CLIENT, GITHUB_URL, LINKEDIN_URL };

export const siteConfig = {
    name: "Protonixs",
    legalName: "Protonixs",
    url: "https://www.protonixs.com",
    owner: AUTHOR_NAME,
    email: AUTHOR_EMAIL,
    logo: "/p-logo.png",
    phone: "+923150401307",
    address: {
        streetAddress: "DHA Phase 8",
        addressLocality: "Lahore",
        addressRegion: "Punjab",
        postalCode: "54000",
        addressCountry: "PK",
    },
    geo: {
        latitude: 31.4697,
        longitude: 74.2728,
    },
    sameAs: [
        ...(GITHUB_URL ? [GITHUB_URL] : []),
        ...(LINKEDIN_URL ? [LINKEDIN_URL] : []),
        "https://www.linkedin.com/company/protonixs",
        "https://www.facebook.com/share/1AVCKR2WJd/",
        "https://www.instagram.com/protonixs",
    ],
    defaultOgImage: "/p-logo.png",
    locale: "en_US",
};

export const servicesSchema = [
    {
        name: "AI Chatbots & RAG Systems",
        description: "Intelligent conversational AI and Retrieval-Augmented Generation systems for customer engagement and business automation.",
        url: "/services",
    },
    {
        name: "Web Development Excellence",
        description: "Custom web applications built with Python and JavaScript, from responsive frontends to scalable backends.",
        url: "/services",
    },
    {
        name: "Enterprise Security & Compliance",
        description: "Bank-grade security with encryption, role-based access control, and industry compliance.",
        url: "/services",
    },
    {
        name: "24/7 Support & Maintenance",
        description: "Round-the-clock technical support, maintenance, and monitoring for production systems.",
        url: "/services",
    },
];
