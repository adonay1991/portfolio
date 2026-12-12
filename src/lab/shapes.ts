import type { ShapeId } from "@/content/types";

/** Generador pseudoaleatorio con semilla (mulberry32): la misma forma en cada carga. */
export function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Rand = () => number;
type Vec = [number, number, number];
type Emit = (x: number, y: number, z: number) => void;

const TAU = Math.PI * 2;

function onSphere(r: Rand): Vec {
  const u = r() * 2 - 1;
  const t = r() * TAU;
  const s = Math.sqrt(1 - u * u);
  return [s * Math.cos(t), u, s * Math.sin(t)];
}

function jitter(r: Rand, amount: number) {
  return (r() - 0.5) * 2 * amount;
}

function segment(r: Rand, a: Vec, b: Vec, emit: Emit, spread = 0.015) {
  const t = r();
  emit(
    a[0] + (b[0] - a[0]) * t + jitter(r, spread),
    a[1] + (b[1] - a[1]) * t + jitter(r, spread),
    a[2] + (b[2] - a[2]) * t + jitter(r, spread),
  );
}

/** Esfera con bandas, como una onda de sonido envolviendo un núcleo. */
function wave(r: Rand, emit: Emit) {
  if (r() < 0.82) {
    const [x, y, z] = onSphere(r);
    const lat = Math.asin(y);
    const band = Math.sin(lat * 9 + Math.atan2(z, x) * 1);
    if (band < -0.35 && r() < 0.85) return wave(r, emit);
    const rad = 1.45 + 0.08 * band + jitter(r, 0.03);
    emit(x * rad, y * rad, z * rad);
  } else {
    const ring = Math.floor(r() * 3);
    const a = r() * TAU;
    const rad = 1.75 + ring * 0.18 + jitter(r, 0.015);
    const tilt = 0.35 - ring * 0.25;
    const y = Math.sin(a) * rad * Math.sin(tilt);
    emit(Math.cos(a) * rad, y + jitter(r, 0.01), Math.sin(a) * rad * Math.cos(tilt));
  }
}

/** Discos apilados: un libro de cuentas visto como una base de datos. */
function stack(r: Rand, emit: Emit) {
  const layers = 7;
  const i = Math.floor(r() * layers);
  const y = -1.35 + (i * 2.7) / (layers - 1);
  const radius = 1.05 + 0.25 * Math.sin((i / (layers - 1)) * Math.PI);
  const a = r() * TAU;
  if (r() < 0.55) {
    emit(Math.cos(a) * radius, y + jitter(r, 0.05), Math.sin(a) * radius);
  } else {
    const rr = radius * Math.sqrt(r());
    emit(Math.cos(a) * rr, y + jitter(r, 0.012), Math.sin(a) * rr);
  }
}

/** Corrientes que bajan en espiral y se juntan en un anillo: muchos proveedores, una API. */
function funnel(r: Rand, emit: Emit) {
  const p = r();
  if (p < 0.72) {
    const streams = 6;
    const k = Math.floor(r() * streams);
    const t = Math.pow(r(), 0.8);
    const a = (k * TAU) / streams + t * Math.PI * 1.1;
    const rad = 1.9 * (1 - t) + 0.35;
    emit(Math.cos(a) * rad + jitter(r, 0.03), 1.7 - t * 2.3 + jitter(r, 0.03), Math.sin(a) * rad + jitter(r, 0.03));
  } else if (p < 0.88) {
    const a = r() * TAU;
    emit(Math.cos(a) * 0.38, -0.6 + jitter(r, 0.02), Math.sin(a) * 0.38);
  } else {
    const a = r() * TAU;
    const rad = 0.12 * Math.sqrt(r());
    emit(Math.cos(a) * rad, -0.6 - r() * 1.2, Math.sin(a) * rad);
  }
}

/** Alturas de las columnas de la cartera: fijas por índice, sin depender del orden de los puntos. */
const PORTFOLIO_BARS = 30;
const PORTFOLIO_ALERTS = new Set([3, 11, 19, 26]);
const PORTFOLIO_BASE = -1.1;
const portfolioHeight = (k: number) => {
  const h = Math.sin(k * 12.9898 + 4.1) * 43758.5453;
  return 0.45 + (h - Math.floor(h)) * 1.95;
};

/**
 * La cartera de clientes de Yndika y Triniom como un gráfico radial: una columna por
 * cliente con su altura (límite y riesgo), unas pocas con la cima encendida (alertas),
 * un arco que protege parte de la cartera (el seguro de crédito) y un anillo en la
 * base por el que pasa el dinero (financiación y cobros).
 */
function portfolio(r: Rand, emit: Emit) {
  const roll = r();
  if (roll < 0.56) {
    // Más puntos en las columnas altas: así todas tienen la misma densidad y se leen nítidas.
    let k = Math.floor(r() * PORTFOLIO_BARS);
    while (r() * 2.4 > portfolioHeight(k)) k = Math.floor(r() * PORTFOLIO_BARS);
    const a = (k / PORTFOLIO_BARS) * TAU;
    const rad = 1.4 + jitter(r, 0.035);
    const t = jitter(r, 0.035);
    const y = PORTFOLIO_BASE + r() * portfolioHeight(k);
    emit(Math.cos(a) * rad - Math.sin(a) * t, y, Math.sin(a) * rad + Math.cos(a) * t);
  } else if (roll < 0.64) {
    const alerts = [...PORTFOLIO_ALERTS];
    const k = alerts[Math.floor(r() * alerts.length)]!;
    const a = (k / PORTFOLIO_BARS) * TAU;
    const [dx, dy, dz] = onSphere(r);
    const s = 0.1 * Math.cbrt(r());
    emit(Math.cos(a) * 1.4 + dx * s, PORTFOLIO_BASE + portfolioHeight(k) + 0.08 + dy * s, Math.sin(a) * 1.4 + dz * s);
  } else if (roll < 0.82) {
    // Arco de cobertura: una pared curva que envuelve un tercio de la cartera, con los cantos marcados.
    const a = 0.15 * Math.PI + r() * 0.75 * Math.PI;
    const edge = r();
    const top = PORTFOLIO_BASE + 2.15;
    const y = edge < 0.35 ? top + jitter(r, 0.015) : edge < 0.5 ? PORTFOLIO_BASE + jitter(r, 0.015) : PORTFOLIO_BASE + r() * 2.15;
    const rad = 2.0 + jitter(r, 0.012);
    emit(Math.cos(a) * rad, y, Math.sin(a) * rad);
  } else if (roll < 0.94) {
    // Anillo de la base con cuentas: el dinero que circula.
    const a = r() * TAU;
    const bead = r() < 0.3;
    const qa = bead ? Math.round(a / (TAU / 48)) * (TAU / 48) + jitter(r, 0.012) : a;
    const rad = 1.82 + jitter(r, bead ? 0.045 : 0.012);
    emit(Math.cos(qa) * rad, PORTFOLIO_BASE + jitter(r, bead ? 0.045 : 0.012), Math.sin(qa) * rad);
  } else {
    // Suelo de la cartera: una retícula polar tenue.
    const ring = 1 + Math.floor(r() * 4);
    const a = r() * TAU;
    emit(Math.cos(a) * ring * 0.3, PORTFOLIO_BASE, Math.sin(a) * ring * 0.3);
  }
}

function ecg(x: number) {
  const t = (x + 1.9) / 3.8;
  const beat = (c: number, h: number, w: number) => h * Math.exp(-((t - c) * (t - c)) / w);
  return beat(0.42, 0.18, 0.0008) + beat(0.5, 1.0, 0.00012) + beat(0.53, -0.45, 0.0002) + beat(0.68, 0.25, 0.002);
}

/** El anillo de un reloj atravesado por un pulso. */
function pulse(r: Rand, emit: Emit) {
  if (r() < 0.68) {
    const a = r() * TAU;
    const b = r() * TAU;
    const R = 1.35;
    const tube = 0.1 + jitter(r, 0.02);
    emit((R + tube * Math.cos(b)) * Math.cos(a), (R + tube * Math.cos(b)) * Math.sin(a), tube * Math.sin(b));
  } else {
    const x = r() * 3.8 - 1.9;
    emit(x, ecg(x) * 1.1 + jitter(r, 0.015), jitter(r, 0.03));
  }
}

/** Doble hélice con nodos: decisiones en una línea de tiempo. */
function helix(r: Rand, emit: Emit) {
  const p = r();
  const t = r();
  const y = -1.8 + t * 3.6;
  const a = t * TAU * 2.2;
  const rad = 0.85;
  if (p < 0.6) {
    const phase = r() < 0.5 ? 0 : Math.PI;
    emit(Math.cos(a + phase) * rad + jitter(r, 0.02), y, Math.sin(a + phase) * rad + jitter(r, 0.02));
  } else if (p < 0.82) {
    const rung = Math.round(t * 22) / 22;
    const ry = -1.8 + rung * 3.6;
    const ra = rung * TAU * 2.2;
    const s = r() * 2 - 1;
    emit(Math.cos(ra) * rad * s, ry, Math.sin(ra) * rad * s);
  } else {
    const node = Math.floor(r() * 6);
    const nt = (node + 0.5) / 6;
    const na = nt * TAU * 2.2;
    const [x, yy, z] = onSphere(r);
    const nr = 0.13 * Math.cbrt(r());
    emit(Math.cos(na) * rad + x * nr, -1.8 + nt * 3.6 + yy * nr, Math.sin(na) * rad + z * nr);
  }
}

const GRAPH_NODES: Vec[] = (() => {
  const r = seeded(7);
  const nodes: Vec[] = [];
  for (let i = 0; i < 14; i++) {
    const [x, y, z] = onSphere(r);
    const d = 0.6 + r() * 1.0;
    nodes.push([x * d * 1.2, y * d, z * d * 0.8]);
  }
  return nodes;
})();

const GRAPH_EDGES: [number, number][] = (() => {
  const edges: [number, number][] = [];
  GRAPH_NODES.forEach((a, i) => {
    const near = GRAPH_NODES.map((b, j) => ({ j, d: Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) }))
      .filter((e) => e.j !== i)
      .sort((p, q) => p.d - q.d)
      .slice(0, 2);
    for (const e of near) if (i < e.j || !edges.some(([x, y]) => x === e.j && y === i)) edges.push([i, e.j]);
  });
  return edges;
})();

/** Una red de nodos conectados: agentes y pasos de un flujo. */
function graph(r: Rand, emit: Emit) {
  if (r() < 0.45) {
    const n = GRAPH_NODES[Math.floor(r() * GRAPH_NODES.length)]!;
    const [x, y, z] = onSphere(r);
    const size = 0.11 + (GRAPH_NODES.indexOf(n) % 3) * 0.04;
    emit(n[0] + x * size, n[1] + y * size, n[2] + z * size);
  } else {
    const [i, j] = GRAPH_EDGES[Math.floor(r() * GRAPH_EDGES.length)]!;
    segment(r, GRAPH_NODES[i]!, GRAPH_NODES[j]!, emit, 0.012);
  }
}

/** Un marco vertical 9:16 con una superficie ondulada dentro: un reel. */
function frame(r: Rand, emit: Emit) {
  const w = 0.82;
  const h = 1.46;
  if (r() < 0.32) {
    // Recorre el perímetro completo: dos lados horizontales (2w) y dos verticales (2h).
    const d = r() * (4 * w + 4 * h);
    let x: number;
    let y: number;
    if (d < 2 * w) {
      x = -w + d;
      y = h;
    } else if (d < 4 * w) {
      x = -w + (d - 2 * w);
      y = -h;
    } else if (d < 4 * w + 2 * h) {
      x = -w;
      y = -h + (d - 4 * w);
    } else {
      x = w;
      y = -h + (d - 4 * w - 2 * h);
    }
    emit(x + jitter(r, 0.012), y + jitter(r, 0.012), jitter(r, 0.02));
  } else {
    const x = (r() * 2 - 1) * (w - 0.08);
    const y = (r() * 2 - 1) * (h - 0.08);
    const z = 0.14 * Math.sin(x * 4 + y * 2.2) + 0.06 * Math.cos(y * 6);
    emit(x, y, z);
  }
}

const ICO: { v: Vec[]; e: [number, number][] } = (() => {
  const t = (1 + Math.sqrt(5)) / 2;
  const raw: Vec[] = [
    [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
    [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
    [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1],
  ];
  const v = raw.map(([x, y, z]) => {
    const l = Math.hypot(x, y, z);
    return [(x / l) * 1.6, (y / l) * 1.6, (z / l) * 1.6] as Vec;
  });
  const e: [number, number][] = [];
  for (let i = 0; i < v.length; i++)
    for (let j = i + 1; j < v.length; j++) {
      const a = v[i]!;
      const b = v[j]!;
      if (Math.abs(Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) - 1.682) < 0.05) e.push([i, j]);
    }
  return { v, e };
})();

/** Un icosaedro de aristas con un núcleo dentro: la jaula que limita a los agentes. */
function shield(r: Rand, emit: Emit) {
  const p = r();
  if (p < 0.62) {
    const [i, j] = ICO.e[Math.floor(r() * ICO.e.length)]!;
    segment(r, ICO.v[i]!, ICO.v[j]!, emit, 0.014);
  } else if (p < 0.75) {
    const v = ICO.v[Math.floor(r() * ICO.v.length)]!;
    const [x, y, z] = onSphere(r);
    emit(v[0] + x * 0.07, v[1] + y * 0.07, v[2] + z * 0.07);
  } else {
    const [x, y, z] = onSphere(r);
    const rad = 0.55 + jitter(r, 0.03);
    emit(x * rad, y * rad, z * rad);
  }
}

/**
 * La forma de Sobre mí: de la base de datos a la interfaz. Abajo un cilindro de
 * datos, en medio una malla de servicios y arriba una pantalla, unidos por flujos.
 */
function layers(r: Rand, emit: Emit) {
  const p = r();
  if (p < 0.32) {
    // Base de datos: tres discos apilados.
    const disk = Math.floor(r() * 3);
    const y = -2.0 + disk * 0.36;
    const a = r() * TAU;
    const rad = r() < 0.6 ? 0.95 : 0.95 * Math.sqrt(r());
    emit(Math.cos(a) * rad, y + jitter(r, 0.03), Math.sin(a) * rad);
  } else if (p < 0.6) {
    // API: una malla de nodos y conexiones en un plano.
    const n = 4;
    const step = 2.2 / (n - 1);
    if (r() < 0.35) {
      const [x, y, z] = onSphere(r);
      const i = Math.floor(r() * n);
      const j = Math.floor(r() * n);
      emit(-1.1 + i * step + x * 0.07, -0.15 + y * 0.07, -1.1 + j * step + z * 0.07);
    } else {
      const line = Math.floor(r() * n);
      const t = -1.1 + r() * 2.2;
      const fixed = -1.1 + line * step;
      if (r() < 0.5) emit(t, -0.15 + jitter(r, 0.01), fixed);
      else emit(fixed, -0.15 + jitter(r, 0.01), t);
    }
  } else if (p < 0.92) {
    // Interfaz: una pantalla con su marco y bloques de contenido.
    const w = 1.25;
    const h = 0.8;
    const cy = 1.35;
    if (r() < 0.35) {
      const side = Math.floor(r() * 4);
      const t = r() * 2 - 1;
      const x = side < 2 ? t * w : (side === 2 ? -w : w);
      const y = side < 2 ? (side === 0 ? -h : h) : t * h;
      emit(x, cy + y, jitter(r, 0.015));
    } else {
      const row = Math.floor(r() * 5);
      const len = [0.9, 0.55, 0.75, 0.4, 0.65][row]!;
      const x = -w + 0.18 + r() * (2 * w - 0.36) * len;
      const y = h - 0.25 - row * 0.3 + jitter(r, 0.03);
      emit(x, cy + y, jitter(r, 0.01));
    }
  } else {
    // Flujos verticales que unen las capas.
    const k = Math.floor(r() * 5);
    const a = (k / 5) * TAU;
    emit(Math.cos(a) * 0.6, -1.3 + r() * 2.0, Math.sin(a) * 0.6);
  }
}

const generators: Record<ShapeId, (r: Rand, emit: Emit) => void> = {
  wave,
  stack,
  funnel,
  portfolio,
  pulse,
  helix,
  graph,
  frame,
  shield,
  layers,
};

export function generateShape(id: ShapeId, count: number, seed = 1): Float32Array {
  const out = new Float32Array(count * 3);
  const r = seeded(seed * 9973 + id.length * 31 + id.charCodeAt(0));
  let i = 0;
  const emit: Emit = (x, y, z) => {
    out[i * 3] = x;
    out[i * 3 + 1] = y;
    out[i * 3 + 2] = z;
  };
  const gen = generators[id];
  for (i = 0; i < count; i++) gen(r, emit);
  return out;
}

export const SHAPE_IDS = Object.keys(generators) as ShapeId[];

/** Altura (sobre el centro del objeto) a la que la línea guía toca la figura. */
export const ANCHOR_Y = 0.55;

/**
 * Muestra de los puntos de la figura a la altura de la línea guía, como pares (x, z).
 * Con ella se calcula en cada fotograma dónde queda el borde derecho de la silueta.
 */
export function anchorBand(points: Float32Array, max = 400): Float32Array {
  const band: number[] = [];
  for (let i = 0; i < points.length; i += 3) {
    if (Math.abs(points[i + 1]! - ANCHOR_Y) < 0.3) band.push(points[i]!, points[i + 2]!);
  }
  const n = band.length / 2;
  if (n <= max) return new Float32Array(band);
  const out = new Float32Array(max * 2);
  for (let k = 0; k < max; k++) {
    const j = Math.floor((k * n) / max) * 2;
    out[k * 2] = band[j]!;
    out[k * 2 + 1] = band[j + 1]!;
  }
  return out;
}

/**
 * Borde derecho de la silueta (en x, desde el eje) con la figura girada `angle` sobre
 * el eje vertical: el percentil 90 de la x girada, para que una partícula suelta no
 * cuente. La línea toca la figura en vez de un punto fijo que en las estrechas (la
 * hélice) o planas vistas de canto (el anillo) quedaba en el aire.
 */
export function silhouetteEdge(band: Float32Array, angle: number, scratch: Float32Array): number {
  const n = band.length / 2;
  if (n < 10) return 0.75;
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  for (let k = 0; k < n; k++) scratch[k] = band[k * 2]! * c + band[k * 2 + 1]! * s;
  const view = scratch.subarray(0, n).sort();
  return Math.min(Math.max(view[Math.floor(n * 0.9)]!, 0.15), 1.6);
}
