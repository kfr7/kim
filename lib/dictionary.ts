import "server-only";
import en from "@/content/en";
import es from "@/content/es";
import type { Locale } from "./i18n";

const dictionaries = { en, es };

export function getDictionary(lang: Locale) {
  return dictionaries[lang];
}
