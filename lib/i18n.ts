/** Translation display languages. "none" = English only. */
export type Lang = "ko" | "ja" | "fr" | "es" | "zh";
export type LangChoice = Lang | "none";

/** Full-text translations attached to quotes/passages. */
export type Tr = Record<Lang, string>;

export const LANG_OPTIONS: { id: LangChoice; label: string }[] = [
  { id: "none", label: "✕ ENGLISH ONLY" },
  { id: "ko", label: "🇰🇷 한국어" },
  { id: "ja", label: "🇯🇵 日本語" },
  { id: "fr", label: "🇫🇷 Français" },
  { id: "es", label: "🇪🇸 Español" },
  { id: "zh", label: "🇨🇳 中文" },
];

/** Column index into dictionary tuples: [ko, ja, fr, es, zh]. */
export const LANG_INDEX: Record<Lang, number> = {
  ko: 0,
  ja: 1,
  fr: 2,
  es: 3,
  zh: 4,
};

export function isLang(v: string): v is Lang {
  return v in LANG_INDEX;
}
