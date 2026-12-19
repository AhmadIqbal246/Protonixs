import Image from "next/image";
import Link from "next/link";
import {
    AUTHOR_BIO,
    AUTHOR_LOCATION,
    AUTHOR_NAME,
    AUTHOR_PHOTO,
    AUTHOR_ROLE,
    AUTHOR_SLUG,
    GITHUB_URL,
    LINKEDIN_URL,
} from "@/config/site";

export default function AuthorCard({ heading = "p", photoSize = 68, priority = false }) {
    const HeadingTag = heading;
    return (
        <aside className="author-card">
            <Image
                alt={`Portrait of ${AUTHOR_NAME}`}
                className="author-photo"
                height={photoSize}
                priority={priority}
                src={AUTHOR_PHOTO}
                width={photoSize}
            />
            <div>
                <HeadingTag>
                    {heading === "h1" ? AUTHOR_NAME : <Link href={`/authors/${AUTHOR_SLUG}`}>{AUTHOR_NAME}</Link>}
                </HeadingTag>
                <p>{AUTHOR_ROLE}</p>
                <p>{AUTHOR_LOCATION}</p>
                <p>{AUTHOR_BIO}</p>
                {LINKEDIN_URL ? (
                    <p>
                        <a href={LINKEDIN_URL} rel="noopener noreferrer" target="_blank">LinkedIn</a>
                    </p>
                ) : null}
                {GITHUB_URL ? (
                    <p>
                        <a href={GITHUB_URL} rel="noopener noreferrer" target="_blank">GitHub</a>
                    </p>
                ) : null}
            </div>
        </aside>
    );
}
