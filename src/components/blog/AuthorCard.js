import Image from "next/image";
import Link from "next/link";
import AuthorSocialLinks from "@/components/blog/AuthorSocialLinks";
import {
    AUTHOR_BIO,
    AUTHOR_LOCATION,
    AUTHOR_NAME,
    AUTHOR_PHOTO,
    AUTHOR_ROLE,
    AUTHOR_SHORT_BIO,
    AUTHOR_SLUG,
} from "@/config/site";

export default function AuthorCard({
    heading = "p",
    photoSize = 68,
    priority = false,
    variant = "article",
}) {
    const HeadingTag = heading;
    const bio = variant === "full" ? AUTHOR_BIO : AUTHOR_SHORT_BIO;
    return (
        <aside className="author-card">
            <Image
                alt={`Portrait of ${AUTHOR_NAME}`}
                className="author-photo"
                height={photoSize}
                priority={priority}
                sizes={`${photoSize}px`}
                src={AUTHOR_PHOTO}
                width={photoSize}
            />
            <div>
                <HeadingTag>
                    {heading === "h1" ? AUTHOR_NAME : <Link href={`/authors/${AUTHOR_SLUG}`}>{AUTHOR_NAME}</Link>}
                </HeadingTag>
                <p>{AUTHOR_ROLE}</p>
                {variant === "full" ? <p>{AUTHOR_LOCATION}</p> : null}
                <p>{bio}</p>
                <AuthorSocialLinks />
                {variant === "article" ? (
                    <p className="author-more">
                        <Link href={`/authors/${AUTHOR_SLUG}`}>More about the author →</Link>
                    </p>
                ) : null}
            </div>
        </aside>
    );
}
