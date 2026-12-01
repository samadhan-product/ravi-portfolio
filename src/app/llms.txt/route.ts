import { aiFocus, education, experience, faqs, profile, skills, stats } from "@/lib/content";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

// llms.txt (llmstxt.org): a plain-Markdown brief that AI assistants and answer engines can ingest without running JS.
export function GET() {
  const body = [
    `# ${profile.name}`,
    "",
    `> ${profile.role} — ${profile.focus}. Principal Technical Product Manager at Bajaj Finserv Health, ${profile.location}. 12+ years of experience, 8+ in payments and fintech, previously at PhonePe, PayU and Paytm.`,
    "",
    profile.summary,
    "",
    "## Key facts",
    ...stats.map((s) => `- ${s.label}: ${s.value}${s.suffix} (${s.note})`),
    `- Location: ${profile.location}`,
    `- Website: ${siteUrl}`,
    `- LinkedIn: ${profile.linkedin}`,
    `- Email: ${profile.email}`,
    "",
    "## Experience",
    ...experience.flatMap((r) => [
      "",
      `### ${r.title}, ${r.company} (${r.place}) — ${r.period}`,
      ...(r.context ? [`Context: ${r.context}`] : []),
      ...r.tracks.flatMap((t) => [`- **${t.name}**`, ...t.points.map((p) => `  - ${p}`)]),
    ]),
    "",
    "## Skills",
    ...Object.entries(skills).map(([g, list]) => `- ${g}: ${list.join(", ")}`),
    "",
    "## Applied AI focus",
    `- Use cases: ${aiFocus.useCases.join("; ")}`,
    `- Evaluation priorities: ${aiFocus.evaluation.join(", ")}`,
    "",
    "## Education & recognition",
    `- ${education.degree}, ${education.school} (${education.period})`,
    ...education.recognition.map((r) => `- ${r}`),
    "",
    "## FAQ",
    ...faqs.flatMap((f) => ["", `### ${f.q}`, f.a]),
    "",
  ].join("\n");

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
