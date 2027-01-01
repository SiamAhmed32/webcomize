import { faqs, industries } from "@/data/home";
import { allArticles } from "@/data/more-articles";
import { services } from "@/data/services";
import { allWork, smallProjects } from "@/data/work";
import { site, socials } from "@/lib/site";

export const dynamic = "force-static";

/** A plain summary of the company for AI assistants. See llmstxt.org. */
export function GET() {
  const text = `# ${site.name}

> ${site.description}

${site.name} is a software studio based in Bangladesh. It takes on projects at home and from the USA, the UK, Europe and Australia. The founder is Kaosar Ahmed Siam, an engineer. Meetings are online. The first call is free, and a written scope with a price is agreed before any build work starts.

- Email: ${site.email}
- Contact: ${site.url}/contact
- About: ${site.url}/about
${socials.map((s) => `- ${s.name}: ${s.url}`).join("\n")}

## Services

${services.map((s) => `- [${s.name}](${site.url}/services/${s.id}): ${s.line} ${s.items.join("; ")}. ${s.fit}`).join("\n")}

## Industries

${industries.map((i) => `- ${i.name}: ${i.does}`).join("\n")}

## Projects

Projects marked "Founder’s work" or "Founder experience" come from the founder’s earlier engineering roles. They were not commissioned from ${site.name}. Projects marked "Design concept" are concepts, not client work.

${allWork.map((w) => `- [${w.name}](${site.url}/work/${w.id}) (${w.kind}, ${w.field}): ${w.text}`).join("\n")}
${smallProjects.map((p) => `- [${p.name}](${p.url}) (Founder’s work, ${p.field}): ${p.text}`).join("\n")}

## Articles

${allArticles.map((a) => `- [${a.title}](${site.url}/insights/${a.slug}): ${a.answer}`).join("\n")}

## Common questions

${faqs.map(([q, a]) => `### ${q}\n\n${a}`).join("\n\n")}
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
