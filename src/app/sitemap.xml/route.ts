import { headers } from "next/headers";
import { CHIMNEY_URL, isChimneyHost } from "@/data/chimney";

export async function GET() {
  const host = (await headers()).get("host");
  if (!isChimneyHost(host)) return new Response("Not found", { status: 404 });

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${CHIMNEY_URL}/</loc>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
