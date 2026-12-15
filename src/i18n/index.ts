import en from "./en";
import es from "./es";

export const languages = { en: "English", es: "Español" } as const;
export type Lang = keyof typeof languages;
export const paths: Record<Lang, string> = { en: "/", es: "/es/" };

const dict = { en, es };
export const t = (lang: Lang) => dict[lang];
export type Dict = typeof en;
