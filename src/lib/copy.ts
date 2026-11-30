import type { MotherTongue, StudyCard } from "../types";

function leadUpper(text: string, locale: string) {
  const index = text.search(/\p{L}/u);
  if (index < 0) return text;
  const letter = text.charAt(index);
  const upper = letter.toLocaleUpperCase(locale);
  if (letter === upper) return text;
  return text.slice(0, index) + upper + text.slice(index + 1);
}

export function capitalizedItalian(text: string) {
  return leadUpper(text, "it");
}

export function translationOf(card: StudyCard, lang: MotherTongue) {
  const text = card.translation[lang];
  return lang === "uk" ? leadUpper(text, "uk") : text;
}

export function exampleTranslationOf(card: StudyCard, lang: MotherTongue) {
  const text = card.exampleTranslation?.[lang];
  if (!text || lang !== "uk") return text;
  return leadUpper(text, "uk");
}

export const LEVELS = [
  { id: "A1" as const, nameKey: "beginner" as const },
  { id: "A2" as const, nameKey: "elementary" as const },
  { id: "B1" as const, nameKey: "intermediate" as const },
  { id: "B2" as const, nameKey: "advanced" as const },
];
