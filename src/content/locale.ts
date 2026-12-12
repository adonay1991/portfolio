import { DEFAULT_LOCALE, LOCALES, type Locale } from "./types";

/** Elige el idioma por la cabecera Accept-Language, respetando los pesos q. */
export function preferredLocale(header: string | null): Locale {
  if (!header) return DEFAULT_LOCALE;
  const ranked = header
    .split(",")
    .map((part, order) => {
      const [tag = "", ...params] = part.split(";").map((s) => s.trim());
      const q = params.find((p) => p.startsWith("q="));
      const weight = q ? Number(q.slice(2)) : 1;
      return { lang: tag.slice(0, 2).toLowerCase(), q: Number.isFinite(weight) ? weight : 0, order };
    })
    .sort((a, b) => b.q - a.q || a.order - b.order);
  for (const { lang, q } of ranked) if (q > 0 && (LOCALES as readonly string[]).includes(lang)) return lang as Locale;
  return DEFAULT_LOCALE;
}

/**
 * Qué hacer con una ruta: nada si ya lleva un idioma válido, o la ruta a la que redirigir.
 * Un prefijo con otra caja (/ES/...) se normaliza en vez de anteponer otro idioma.
 */
export function localeRedirect(pathname: string, acceptLanguage: string | null): string | null {
  const first = pathname.split("/")[1] ?? "";
  if ((LOCALES as readonly string[]).includes(first)) return null;
  const lower = first.toLowerCase();
  if ((LOCALES as readonly string[]).includes(lower)) return `/${lower}${pathname.slice(first.length + 1)}`;
  return `/${preferredLocale(acceptLanguage)}${pathname === "/" ? "" : pathname}`;
}
