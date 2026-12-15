// Datos que no dependen del idioma: links, stack y proyectos.
export const profile = {
  name: "Rodrigo Turell",
  email: "rodrigoturell@gmail.com",
  github: "https://github.com/Rturell",
  linkedin: "https://www.linkedin.com/in/rodrigoturell/",
  location: "Montevideo, Uruguay",
  analyticsId: "G-7JPP1T1P4X",
};

export const accents = ["green", "magenta", "yellow", "orange", "red"] as const;
export type Accent = (typeof accents)[number];

export const stack = {
  commerce: ["NetSuite", "SuiteScript", "SuiteCommerce", "Shopify", "Liquid"],
  frontend: ["JavaScript", "TypeScript", "React", "Vue", "Astro", "HTML", "SCSS"],
  backend: ["PHP", "Laravel", "Python", "SQL", "Supabase"],
  tools: ["Git", "WordPress", "Figma", "Vercel"],
} as const;
export type StackGroup = keyof typeof stack;

// Casos de trabajo sin nombres de clientes (confidencialidad). "key" apunta al texto en i18n (work.cases).
export const cases = [
  { key: "suitescript", accent: "green", tags: ["SuiteScript 2.x", "JavaScript", "NetSuite"] },
  { key: "suitecommerce", accent: "magenta", tags: ["SuiteCommerce", "JavaScript", "SCSS"] },
  { key: "shopify", accent: "yellow", tags: ["Shopify", "Liquid", "JavaScript"] },
  { key: "shopifyApps", accent: "red", tags: ["Shopify Admin API", "GraphQL", "JavaScript"] },
  { key: "integrations", accent: "orange", tags: ["REST APIs", "NetSuite", "Shopify"] },
] as const;
export type CaseKey = (typeof cases)[number]["key"];

export const sideProjects = [
  { key: "tickets", accent: "magenta", tags: ["React", "Vite", "Supabase", "Vercel"], live: "https://album-entradas.vercel.app" },
  { key: "lights", accent: "yellow", tags: ["Python", "JavaScript", "UDP", "iOS Shortcuts"] },
] as const;
export type SideKey = (typeof sideProjects)[number]["key"];

export const earlier = [
  { key: "capitulo", name: "Capítulo Uruguay", tags: ["WordPress", "PHP", "Timber", "ACF", "Bootstrap"], live: "https://capitulo-uruguay.netlify.app/", code: "https://github.com/Rturell/CapRed" },
  { key: "idas", name: "Idas & Vueltas", tags: ["WordPress", "PHP", "Timber", "ACF", "Bootstrap"], live: "https://idasyvueltas.netlify.app/" },
  { key: "blacksmoke", name: "Black Smoke", tags: ["HTML", "CSS", "JavaScript", "Bootstrap"], live: "https://blacksmoke.com.uy/", code: "https://github.com/Rturell/BlackSmoke" },
  { key: "autovip", name: "Auto Vip", tags: ["Laravel", "PHP", "MySQL"], code: "https://github.com/Rturell/ha_blog" },
  { key: "movies", name: "Movie Finder", tags: ["JavaScript", "AJAX", "OMDb API"], live: "https://buscadordepeliculas.netlify.app/", code: "https://github.com/Rturell/moviesearch" },
] as const;
export type EarlierKey = (typeof earlier)[number]["key"];

// Experiencia: fechas "YYYY" o "YYYY-MM"; end null = actualidad. "key" apunta a experience.items en i18n.
export const jobs = [
  { key: "ucFull", company: "UnlockCommerce", start: "2024-02", end: null, accent: "green" },
  { key: "ucUi", company: "UnlockCommerce", start: "2021-10", end: "2024-03", accent: "green" },
  { key: "freelanceDev", company: "Freelance", start: "2020-02", end: "2021-12", accent: "magenta" },
  { key: "freelanceCopy", company: "Freelance", start: "2017-09", end: "2019-12", accent: "yellow" },
  { key: "escenario", company: "Escenario Publicidad", start: "2013-08", end: "2016-08", accent: "orange" },
  { key: "vaca", company: "VACA Boutique Creativa", start: "2011-09", end: "2013-08", accent: "red" },
] as const;
export type JobKey = (typeof jobs)[number]["key"];

// years vacío = no se muestra el año. credentials: links a las credenciales (label null = texto "Credencial" de i18n).
type Credential = { label: string | null; url: string };
export const education: { key: string; school: string; years: string; credentials?: Credential[] }[] = [
  { key: "shopifyDev", school: "Shopify · Development Fundamentals", years: "2025", credentials: [{ label: null, url: "https://www.credly.com/badges/13132dab-feea-4db9-b7ab-edf7e9f2a026/public_url" }] },
  { key: "cs50", school: "Harvard · CS50", years: "2025", credentials: [{ label: null, url: "https://certificates.cs50.io/b492776a-5b08-43a7-bcf8-08edf17ee80b.pdf" }] },
  { key: "coderhouse", school: "Coderhouse", years: "2023 – 2024", credentials: [
    { label: "JavaScript", url: "https://pub.coderhouse.com/legacy-certificates/65089c00a2de4b8cedaac974" },
    { label: "React", url: "https://pub.coderhouse.com/legacy-certificates/65fdd33ae6b92a711b309233" },
  ] },
  { key: "hack", school: "Hack Academy", years: "2020" },
  { key: "udelar", school: "Universidad de la República", years: "2012 – 2018" },
];
export type EduKey = "shopifyDev" | "cs50" | "coderhouse" | "hack" | "udelar";
