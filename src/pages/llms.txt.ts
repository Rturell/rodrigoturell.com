import type { APIRoute } from "astro";
import { paths } from "../i18n";
import en from "../i18n/en";
import { profile, stack, cases, jobs, education, earlier, sideProjects, type StackGroup } from "../data";

// Resumen en texto plano para agentes de IA (https://llmstxt.org). Se arma con los mismos datos que la página.
export const GET: APIRoute = ({ site }) => {
  const url = (p: string) => new URL(p, site).href;
  const groups = Object.keys(stack) as StackGroup[];
  const body = `# ${profile.name}

> ${en.meta.description}

${en.about.body.join("\n\n")}

## What I do

${cases.map((c) => `- ${en.work.cases[c.key].title}: ${en.work.cases[c.key].text}`).join("\n")}

## Stack

${groups.map((g) => `- ${en.about.stack[g]}: ${stack[g].join(", ")}`).join("\n")}

## Experience

${jobs.map((j) => `- ${en.experience.items[j.key].role} at ${j.company} (${j.start} to ${j.end ?? "present"}): ${en.experience.items[j.key].text}`).join("\n")}

## Education

${education.map((e) => `- ${e.school} (${e.years}): ${en.experience.education[e.key]}`).join("\n")}

## Projects

${sideProjects.map((p) => `- ${en.projects.items[p.key].name}: ${en.projects.items[p.key].text}${"live" in p ? ` ${p.live}` : ""}`).join("\n")}
${earlier.map((e) => `- ${e.name}: ${en.earlier.items[e.key]}${"live" in e ? ` ${e.live}` : ""}`).join("\n")}

## Contact

- Email: ${profile.email}
- LinkedIn: ${profile.linkedin}
- GitHub: ${profile.github}
- Site: [English](${url(paths.en)}), [Español](${url(paths.es)})
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
