import { headers } from "next/headers";
import { CHIMNEY_URL, isChimneyHost } from "@/data/chimney";

// Only the chimney domain serves robots.txt. Other brand domains keep today's behaviour (404).
export async function GET() {
  const host = (await headers()).get("host");
  if (!isChimneyHost(host)) return new Response("Not found", { status: 404 });

  const body = [
    "User-agent: *",
    "Allow: /",
    "Disallow: /api/",
    "",
    "# AI search and answer engines are welcome to read and cite this site.",
    ...["GPTBot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "ClaudeBot", "Claude-SearchBot", "Google-Extended", "Applebot-Extended", "Bingbot"].flatMap((bot) => [`User-agent: ${bot}`, "Allow: /", ""]),
    `Sitemap: ${CHIMNEY_URL}/sitemap.xml`,
    "",
  ].join("\n");

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
