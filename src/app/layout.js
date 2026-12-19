import { inter } from "@/lib/fonts";
import "./globals.css";
import GoogleAnalytics, { GoogleTagManagerNoscript } from "@/components/analytics/GoogleAnalytics";
import JsonLd from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo/metadata";
import { globalSchemas } from "@/lib/seo/schemas";
import { siteConfig } from "@/lib/seo/site-config";
import { ADSENSE_CLIENT } from "@/config/site";

const adsenseClientId = ADSENSE_CLIENT || process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || "";
const consentPlatformConfigured = process.env.NEXT_PUBLIC_CONSENT_PLATFORM_CONFIGURED === "true";
if (adsenseClientId && !/^ca-pub-\d+$/.test(adsenseClientId)) {
    throw new Error("ADSENSE_CLIENT must be a valid ca-pub- publisher ID.");
}

const verification = {};
if (process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION) {
    verification.google = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
}
if (process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION) {
    verification.other = { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION };
}

export const metadata = {
    metadataBase: new URL(siteConfig.url),
    ...pageMetadata.home,
    ...(Object.keys(verification).length ? { verification } : {}),
    ...(adsenseClientId ? { other: { "google-adsense-account": adsenseClientId } } : {}),
};

export default function RootLayout({ children }) {
    return (
        <html lang="en" className={inter.variable} data-theme="light" suppressHydrationWarning>
            <head>
                <script
                    dangerouslySetInnerHTML={{
                        __html: `(function(){try{var t=localStorage.getItem("protonixs-theme");if(t==="dark"||t==="light"){document.documentElement.dataset.theme=t;}}catch(e){}})();`,
                    }}
                />
                {adsenseClientId ? (
                    <script
                        async
                        src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClientId}`}
                        crossOrigin="anonymous"
                    />
                ) : null}
            </head>
            <body>
                <a className="skip-link" href="#main-content">Skip to content</a>
                {consentPlatformConfigured ? <GoogleTagManagerNoscript /> : null}
                <JsonLd data={globalSchemas()} />
                {consentPlatformConfigured ? <GoogleAnalytics /> : null}
                {children}
            </body>
        </html>
    );
}
