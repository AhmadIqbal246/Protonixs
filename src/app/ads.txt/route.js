import { ADSENSE_CLIENT } from "@/config/site";

export function GET() {
    if (!ADSENSE_CLIENT) {
        return new Response("Not Found", {
            status: 404,
            headers: { "Content-Type": "text/plain; charset=utf-8" },
        });
    }
    const publisherId = ADSENSE_CLIENT.replace(/^ca-/, "");
    return new Response(`google.com, ${publisherId}, DIRECT, f08c47fec0942fa0\n`, {
        headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
}
