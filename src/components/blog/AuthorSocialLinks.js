import { Github, Linkedin } from "lucide-react";
import { GITHUB_URL, LINKEDIN_URL } from "@/config/site";

export default function AuthorSocialLinks({ compact = false }) {
    const links = [
        LINKEDIN_URL ? { href: LINKEDIN_URL, label: "LinkedIn", Icon: Linkedin } : null,
        GITHUB_URL ? { href: GITHUB_URL, label: "GitHub", Icon: Github } : null,
    ].filter(Boolean);
    if (!links.length) return null;
    return (
        <ul className={`author-social${compact ? " author-social--compact" : ""}`}>
            {links.map(({ href, label, Icon }) => (
                <li key={label}>
                    <a
                        aria-label={`${label} profile of M. Ahmad Iqbal`}
                        href={href}
                        rel="noopener me"
                        target="_blank"
                    >
                        <Icon aria-hidden="true" />
                        <span>{label}</span>
                    </a>
                </li>
            ))}
        </ul>
    );
}
