import { describe, expect, test } from "bun:test";
import { anchorBand, generateShape, SHAPE_IDS, silhouetteEdge } from "./shapes";

describe("generateShape", () => {
  for (const id of SHAPE_IDS) {
    test(`${id}: rellena todos los puntos con valores finitos y acotados`, () => {
      const count = 4000;
      const pts = generateShape(id, count);
      expect(pts.length).toBe(count * 3);
      let max = 0;
      let nonZero = 0;
      for (const v of pts) {
        expect(Number.isFinite(v)).toBe(true);
        max = Math.max(max, Math.abs(v));
        if (v !== 0) nonZero++;
      }
      expect(max).toBeLessThan(2.3);
      expect(nonZero).toBeGreaterThan(count * 2);
    });
  }

  test("frame: el marco tiene sus cuatro lados", () => {
    const n = 20000;
    const p = generateShape("frame", n);
    const side = { left: 0, right: 0, top: 0, bottom: 0 };
    for (let i = 0; i < n; i++) {
      const x = p[i * 3]!;
      const y = p[i * 3 + 1]!;
      if (x < -0.79) side.left++;
      if (x > 0.79) side.right++;
      if (y > 1.43) side.top++;
      if (y < -1.43) side.bottom++;
    }
    expect(side.left / side.right).toBeGreaterThan(0.8);
    expect(side.left / side.right).toBeLessThan(1.25);
    expect(side.top / side.bottom).toBeGreaterThan(0.8);
    expect(side.top / side.bottom).toBeLessThan(1.25);
  });

  test("portfolio: columnas, alertas, arco de cobertura y anillo de la base", () => {
    const n = 20000;
    const p = generateShape("portfolio", n);
    let arc = 0;
    let ring = 0;
    let tall = 0;
    for (let i = 0; i < n; i++) {
      const x = p[i * 3]!;
      const y = p[i * 3 + 1]!;
      const z = p[i * 3 + 2]!;
      const rad = Math.hypot(x, z);
      if (rad > 1.95) arc++;
      if (rad > 1.75 && rad < 1.9 && Math.abs(y + 1.1) < 0.06) ring++;
      if (rad < 1.5 && rad > 1.3 && y > 0.9) tall++;
    }
    expect(arc / n).toBeGreaterThan(0.12);
    expect(ring / n).toBeGreaterThan(0.08);
    // Hay columnas altas (no todas iguales): la cartera tiene relieve.
    expect(tall / n).toBeGreaterThan(0.01);
  });

  test("es determinista: la misma semilla da la misma forma", () => {
    expect(generateShape("helix", 500, 3)).toEqual(generateShape("helix", 500, 3));
  });
});

describe("silhouetteEdge", () => {
  const scratch = new Float32Array(400);
  const edge = (id: (typeof SHAPE_IDS)[number], angle: number) => silhouetteEdge(anchorBand(generateShape(id, 8000)), angle, scratch);

  test("queda acotado para todas las figuras y ángulos", () => {
    for (const id of SHAPE_IDS)
      for (const a of [0, 0.7, Math.PI / 2, 2.5, Math.PI]) {
        const v = edge(id, a);
        expect(Number.isFinite(v), id).toBe(true);
        expect(v, id).toBeGreaterThanOrEqual(0.15);
        expect(v, id).toBeLessThanOrEqual(1.6);
      }
  });

  test("sigue la anchura: la hélice es más estrecha que la nube con anillos", () => {
    expect(edge("helix", 0)).toBeLessThan(edge("wave", 0));
  });

  test("un anillo plano visto de canto tiene el borde cerca del eje", () => {
    // pulse: anillo en el plano xy; girado 90° se ve de canto.
    expect(edge("pulse", Math.PI / 2)).toBeLessThan(edge("pulse", 0) * 0.5);
  });
});
