import type { Metadata } from "next";
import { person } from "./site";
import type { Locale } from "./types";

/**
 * Metadatos de una página: canonical, alternativas por idioma (con x-default) y la vista
 * previa al compartir. Cada página da los suyos: si no, Open Graph hereda los de la portada.
 */
export function pageMetadata({
  lang,
  path,
  title,
  description,
}: {
  lang: Locale;
  path: string;
  title: string;
  description: string;
}): Metadata {
  return {
    description,
    alternates: {
      canonical: `/${lang}${path}`,
      languages: { es: `/es${path}`, en: `/en${path}`, "x-default": `/es${path}` },
    },
    openGraph: {
      type: "website",
      siteName: person.name,
      title,
      description,
      locale: lang === "es" ? "es_ES" : "en_GB",
      url: `/${lang}${path}`,
      images: [{ url: `/${lang}/opengraph-image`, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title, description, images: [`/${lang}/opengraph-image`] },
  };
}
