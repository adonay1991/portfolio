import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { SITE_URL } from "@/content/site";
import { LOCALES } from "@/content/types";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/about", ...projects.map((p) => `/work/${p.slug}`)];
  return paths.flatMap((path) =>
    LOCALES.map((lang) => ({
      url: `${SITE_URL}/${lang}${path}`,
      alternates: {
        languages: {
          ...Object.fromEntries(LOCALES.map((l) => [l, `${SITE_URL}/${l}${path}`])),
          "x-default": `${SITE_URL}/es${path}`,
        },
      },
    })),
  );
}
