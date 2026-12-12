import { describe, expect, test } from "bun:test";
import { projects } from "./projects";
import { about, ui } from "./site";
import { LOCALES } from "./types";
import { SHAPE_IDS } from "@/lab/shapes";

const ANGLE_QUOTES = /[«»]/;

function strings(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(strings);
  if (value && typeof value === "object") return Object.values(value).flatMap(strings);
  return [];
}

describe("proyectos", () => {
  test("los slugs son únicos y válidos en una URL", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const s of slugs) expect(s).toMatch(/^[a-z0-9-]+$/);
  });

  test("cada proyecto tiene una forma conocida y cuatro secciones", () => {
    for (const p of projects) {
      expect(SHAPE_IDS).toContain(p.shape);
      expect(p.sections.length).toBe(4);
    }
  });

  test("ningún texto queda vacío en ningún idioma", () => {
    for (const p of projects) {
      for (const field of [p.title, p.category, p.client, p.role, p.headline, p.summary]) {
        for (const l of LOCALES) expect(field[l].trim().length).toBeGreaterThan(0);
      }
      for (const s of p.sections) for (const l of LOCALES) expect(s.body[l].trim().length).toBeGreaterThan(0);
    }
  });

  test("no nombra productos privados", () => {
    const text = strings(projects).join(" ").toLowerCase();
    for (const name of ["casara", "orvian", "drawbridge", "specialtours", "red turística"]) {
      expect(text).not.toContain(name);
    }
  });
});

describe("textos", () => {
  test("la interfaz tiene las mismas claves en los dos idiomas", () => {
    expect(Object.keys(ui.en).sort()).toEqual(Object.keys(ui.es).sort());
  });

  test("sin comillas angulares", () => {
    for (const s of strings([projects, ui, about])) expect(ANGLE_QUOTES.test(s)).toBe(false);
  });
});
