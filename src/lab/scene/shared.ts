import * as THREE from "three";

/** Estado propio de la escena, que cambia en cada fotograma. */
export interface SceneState {
  /** Cuánta luz tiene la sala: 0 en la puerta, 1 dentro. */
  reveal: number;
  /** Opacidad de las aristas de plano (la sala dibujada en líneas). */
  lines: number;
  /**
   * La escena nace asentada (ya se entró en esta sesión): en el primer fotograma con
   * vista, la cámara se coloca sin viajar y las partículas toman la forma sin cambio.
   */
  snapCamera: boolean;
  snapShape: boolean;
}

/**
 * Cámara, giro y reloj del último fotograma pintado. Al cambiar de idioma Next vuelve a
 * montar el layout entero, pero este módulo sigue vivo en el documento: la escena nueva
 * los retoma donde estaban y el cambio no se nota. Tras una recarga empieza vacío y la
 * escena se asienta en el encuadre de la vista.
 */
export const carry: {
  camera: { pos: THREE.Vector3; look: THREE.Vector3 } | null;
  rotation: number;
  time: number;
} = { camera: null, rotation: 0, time: 0 };

export const OBJECT_CENTER = new THREE.Vector3(0, 2.7, 0);

export function damp(current: number, target: number, lambda: number, dt: number) {
  return THREE.MathUtils.lerp(current, target, 1 - Math.exp(-lambda * dt));
}

/** Ruido de valor en 2D para texturas procedurales. */
function hash(x: number, y: number, seed: number) {
  const s = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453;
  return s - Math.floor(s);
}

function valueNoise(x: number, y: number, seed: number, period: number) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const w = (i: number, j: number) => hash(((xi + i) % period + period) % period, ((yi + j) % period + period) % period, seed);
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  return THREE.MathUtils.lerp(THREE.MathUtils.lerp(w(0, 0), w(1, 0), u), THREE.MathUtils.lerp(w(0, 1), w(1, 1), u), v);
}

/** Textura de hormigón: manchas suaves, poros y vetas verticales, repetible sin costuras. */
export function concreteTexture(size = 256) {
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      let n = 0;
      let amp = 0.55;
      let freq = 4;
      for (let o = 0; o < 5; o++) {
        n += amp * valueNoise((x / size) * freq, (y / size) * freq, 3 + o, freq);
        amp *= 0.5;
        freq *= 2;
      }
      const streak = 0.06 * valueNoise((x / size) * 64, (y / size) * 3, 11, 64);
      const pore = hash(x, y, 5) > 0.985 ? -0.18 : 0;
      const v = THREE.MathUtils.clamp(0.42 + (n - 0.5) * 0.55 + streak + pore, 0, 1) * 255;
      const i = (y * size + x) * 4;
      data[i] = v;
      data[i + 1] = v;
      data[i + 2] = v * 1.03;
      data[i + 3] = 255;
    }
  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.needsUpdate = true;
  return tex;
}

/** Chapa perforada: una retícula de agujeros sobre metal oscuro. */
export function perforatedTexture(size = 64) {
  const data = new Uint8Array(size * size * 4);
  const c = size / 2;
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const d = Math.hypot(x - c + 0.5, y - c + 0.5) / (size * 0.22);
      const hole = THREE.MathUtils.smoothstep(1.0, 0.75, d);
      const rim = THREE.MathUtils.smoothstep(1.25, 1.0, d) * (1 - hole);
      const v = 70 + rim * 70 - hole * 60;
      const i = (y * size + x) * 4;
      data[i] = v;
      data[i + 1] = v;
      data[i + 2] = v + 4;
      data[i + 3] = 255;
    }
  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}
