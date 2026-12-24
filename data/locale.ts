export type Language = "en" | "sr";

export function localizedPath(language: Language, path: string) {
  return language === "en" ? path : path === "/" ? "/sr" : `/sr${path}`;
}

export function pageAlternates(path: string, language: Language) {
  return { canonical: localizedPath(language, path), languages: { en: path, "sr-Latn": localizedPath("sr", path), "x-default": path } };
}
