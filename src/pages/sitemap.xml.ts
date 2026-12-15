import type { APIRoute } from "astro";
import { languages, paths, type Lang } from "../i18n";

// Una entrada por idioma, cada una con sus alternativas hreflang.
export const GET: APIRoute = ({ site }) => {
  const langs = Object.keys(languages) as Lang[];
  const url = (l: Lang) => new URL(paths[l], site).href;
  const alternates = langs.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${url(l)}"/>`).join("\n");
  const lastmod = new Date().toISOString().slice(0, 10);
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${langs.map((l) => `  <url>
    <loc>${url(l)}</loc>
    <lastmod>${lastmod}</lastmod>
${alternates}
  </url>`).join("\n")}
</urlset>
`;
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
