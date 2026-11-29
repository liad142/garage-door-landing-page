import { headers } from "next/headers";
import { chimney, CHIMNEY_URL, isChimneyHost } from "@/data/chimney";

// Plain-text summary for AI assistants (llmstxt.org format). Chimney domain only.
export async function GET() {
  const host = (await headers()).get("host");
  if (!isChimneyHost(host)) return new Response("Not found", { status: 404 });

  const lines = [
    `# ${chimney.name}`,
    "",
    `> Chimney sweeps and inspections, chimney repair, air duct cleaning and dryer vent cleaning in Washington DC, Maryland and Virginia. ${chimney.facts.join(". ")}. Phone: ${chimney.phoneDisplay}.`,
    "",
    "## Services",
    "",
    ...chimney.services.map((s) => `- [${s.title}](${CHIMNEY_URL}/#${s.id}): ${s.answer}`),
    "",
    "## Service area",
    "",
    ...chimney.areas.map((a) => `- ${a.region}: ${a.places.join(", ")}`),
    "",
    "## Questions",
    "",
    ...chimney.faqs.map((f) => `- ${f.question} ${f.answer}`),
    "",
    "## Contact",
    "",
    `- Phone: ${chimney.phoneDisplay}`,
    `- Free estimate form: ${CHIMNEY_URL}/#estimate`,
    "",
  ];

  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
