import { describe, expect, test } from "bun:test";
import { localeRedirect, preferredLocale } from "./locale";

describe("preferredLocale", () => {
  test("sin cabecera, español", () => expect(preferredLocale(null)).toBe("es"));
  test("inglés primero", () => expect(preferredLocale("en-GB,en;q=0.9,es;q=0.5")).toBe("en"));
  test("respeta q con espacios", () => expect(preferredLocale("en; q=0.5, es; q=0.9")).toBe("es"));
  test("idioma no soportado cae al siguiente", () => expect(preferredLocale("fr-FR,en;q=0.8")).toBe("en"));
  test("solo idiomas no soportados, español", () => expect(preferredLocale("fr,de")).toBe("es"));
  test("q=0 no cuenta", () => expect(preferredLocale("en;q=0,fr")).toBe("es"));
});

describe("localeRedirect", () => {
  test("con idioma no redirige", () => {
    expect(localeRedirect("/es", null)).toBeNull();
    expect(localeRedirect("/en/work/ai-reels", null)).toBeNull();
  });
  test("la raíz va al idioma preferido", () => expect(localeRedirect("/", "en")).toBe("/en"));
  test("una ruta sin idioma lo recibe delante", () => expect(localeRedirect("/about", null)).toBe("/es/about"));
  test("normaliza la caja del idioma", () => {
    expect(localeRedirect("/ES/work/ai-reels", "en")).toBe("/es/work/ai-reels");
    expect(localeRedirect("/EN", null)).toBe("/en");
  });
  test("no confunde rutas que empiezan por las mismas letras", () => {
    expect(localeRedirect("/estado", null)).toBe("/es/estado");
  });
});
