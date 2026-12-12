export const LOCALES = ["es", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "es";

/** Un texto en cada idioma de la web. */
export type L = Record<Locale, string>;

export function hasLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/** Forma que toman las partículas de la escena para cada proyecto. */
export type ShapeId =
  | "wave"
  | "stack"
  | "funnel"
  | "portfolio"
  | "pulse"
  | "helix"
  | "graph"
  | "frame"
  | "shield"
  | "layers";

export interface ProjectSection {
  label: L;
  title: L;
  body: L;
}

export interface Project {
  slug: string;
  shape: ShapeId;
  title: L;
  category: L;
  year: string;
  client: L;
  role: L;
  headline: L;
  summary: L;
  tags: string[];
  metric?: { value: string; label: L };
  sections: ProjectSection[];
}
