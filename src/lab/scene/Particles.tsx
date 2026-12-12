"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { projects } from "@/content/projects";
import type { ShapeId } from "@/content/types";
import type { LabRuntime } from "../runtime";
import { ANCHOR_Y, anchorBand, generateShape, silhouetteEdge } from "../shapes";
import { carry, damp, OBJECT_CENTER, type SceneState } from "./shared";

const vertex = /* glsl */ `
  attribute vec3 aFrom;
  attribute vec3 aTo;
  attribute float aSeed;
  uniform float uMorph;
  uniform float uTime;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform float uCalm;
  varying float vSpark;
  varying float vDepth;

  vec3 swirl(vec3 p, float t) {
    return vec3(
      sin(p.y * 2.1 + t * 0.9 + aSeed * 6.0),
      sin(p.z * 1.7 + t * 0.7 + aSeed * 4.0),
      sin(p.x * 1.9 + t * 0.8 + aSeed * 5.0)
    );
  }

  void main() {
    float start = aSeed * 0.35;
    float k = clamp((uMorph - start) / 0.65, 0.0, 1.0);
    k = k * k * (3.0 - 2.0 * k);
    vec3 p = mix(aFrom, aTo, k);
    // En mitad del cambio, las partículas se dispersan y vuelven a juntarse.
    float burst = sin(k * 3.14159);
    p += swirl(p, uTime) * (0.012 * uCalm + burst * 0.55);
    p += normalize(p + 0.0001) * burst * 0.35 * aSeed;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float twinkle = 0.6 + 0.4 * sin(uTime * (1.5 + aSeed * 3.0) + aSeed * 40.0);
    vSpark = step(0.93, aSeed) * twinkle + 0.35 * twinkle;
    vDepth = -mv.z;
    gl_PointSize = uSize * uPixelRatio * (0.55 + aSeed * 0.9) / -mv.z;
  }
`;

const fragment = /* glsl */ `
  uniform float uAlpha;
  varying float vSpark;
  varying float vDepth;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float core = smoothstep(0.5, 0.0, d);
    vec3 cold = vec3(0.70, 0.80, 1.0);
    vec3 col = mix(cold, vec3(1.0), vSpark);
    float fog = clamp(1.0 - (vDepth - 6.0) / 18.0, 0.25, 1.0);
    gl_FragColor = vec4(col * (0.3 + vSpark * 0.85), core * uAlpha * fog * 0.8);
  }
`;

interface Props {
  runtime: LabRuntime;
  state: SceneState;
  count: number;
}

export function Particles({ runtime, state, count }: Props) {
  const points = useRef<THREE.Points>(null);
  const group = useRef<THREE.Group>(null);
  const { size, camera, gl } = useThree();
  const cache = useRef(new Map<string, Float32Array>());
  const shape = useRef<ShapeId | null>(null);
  const morph = useRef(1);
  const probe = useMemo(() => new THREE.Vector3(), []);
  const anchorCache = useRef(new Map<ShapeId, Float32Array>());
  const scratch = useMemo(() => new Float32Array(400), []);
  const anchorR = useRef(0.75);

  const getShape = (id: ShapeId) => {
    const key = `${id}:${count}`;
    let s = cache.current.get(key);
    if (!s) {
      s = generateShape(id, count);
      cache.current.set(key, s);
    }
    return s;
  };

  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const first = generateShape(projects[0]!.shape, count);
    const seeds = new Float32Array(count);
    for (let i = 0; i < count; i++) seeds[i] = Math.random();
    g.setAttribute("position", new THREE.BufferAttribute(first.slice(), 3));
    g.setAttribute("aFrom", new THREE.BufferAttribute(first.slice(), 3));
    g.setAttribute("aTo", new THREE.BufferAttribute(first.slice(), 3));
    g.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 6);
    return g;
  }, [count]);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: vertex,
        fragmentShader: fragment,
        uniforms: {
          uMorph: { value: 1 },
          uTime: { value: 0 },
          uSize: { value: 30 },
          uPixelRatio: { value: 1 },
          uAlpha: { value: 0 },
          uCalm: { value: 1 },
        },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [],
  );

  useEffect(() => () => {
    geometry.dispose();
    material.dispose();
  }, [geometry, material]);

  /** Fija como origen del cambio la posición que tienen ahora las partículas. */
  const retarget = (next: Float32Array) => {
    const from = geometry.getAttribute("aFrom") as THREE.BufferAttribute;
    const to = geometry.getAttribute("aTo") as THREE.BufferAttribute;
    const seeds = geometry.getAttribute("aSeed") as THREE.BufferAttribute;
    const f = from.array as Float32Array;
    const t = to.array as Float32Array;
    const m = morph.current;
    for (let i = 0; i < count; i++) {
      let k = THREE.MathUtils.clamp((m - (seeds.array[i] as number) * 0.35) / 0.65, 0, 1);
      k = k * k * (3 - 2 * k);
      for (let j = 0; j < 3; j++) {
        const idx = i * 3 + j;
        f[idx] = f[idx]! + (t[idx]! - f[idx]!) * k;
      }
    }
    t.set(next);
    from.needsUpdate = true;
    to.needsUpdate = true;
    morph.current = 0;
  };

  /** Coloca las partículas en la forma, sin cambio. */
  const snap = (next: Float32Array) => {
    for (const name of ["position", "aFrom", "aTo"]) {
      const attr = geometry.getAttribute(name) as THREE.BufferAttribute;
      (attr.array as Float32Array).set(next);
      attr.needsUpdate = true;
    }
    morph.current = 1;
  };

  useFrame((_, dt) => {
    const target: ShapeId = runtime.mode === "about" ? "layers" : (projects[runtime.active]?.shape ?? "wave");
    if (shape.current === null) shape.current = projects[0]!.shape;
    if (state.snapShape && runtime.mode !== "gate") {
      state.snapShape = false;
      snap(getShape(target));
      shape.current = target;
      material.uniforms.uTime!.value = carry.time;
      if (group.current) group.current.rotation.y = carry.rotation;
    }
    if (target !== shape.current) {
      retarget(getShape(target));
      shape.current = target;
    }
    morph.current = Math.min(1, morph.current + dt / (runtime.reducedMotion ? 0.4 : 1.6));

    const u = material.uniforms;
    u.uMorph!.value = morph.current;
    u.uTime!.value += dt;
    u.uPixelRatio!.value = gl.getPixelRatio();
    u.uAlpha!.value = THREE.MathUtils.smoothstep(state.reveal, 0.1, 0.7) * (runtime.mode === "about" ? (size.width < size.height ? 0.3 : 0.75) : 1);
    u.uCalm!.value = runtime.reducedMotion ? 0 : 1;
    u.uSize!.value = runtime.mode === "about" ? 30 : size.width < 768 ? 24 : 26;

    const g = group.current;
    if (g) {
      const spin = runtime.reducedMotion ? 0.02 : 0.12;
      g.rotation.y += dt * (runtime.mode === "about" ? spin * 0.25 : spin);
      // Para la escena que sustituya a esta al cambiar de idioma.
      if (!state.snapShape) {
        carry.rotation = g.rotation.y;
        carry.time = u.uTime!.value;
      }
      const lift = Math.sin(u.uTime!.value * 0.6) * 0.06;
      g.position.set(OBJECT_CENTER.x, OBJECT_CENTER.y + lift, OBJECT_CENTER.z);
      const s = runtime.mode === "about" ? 1.0 : 1;
      g.scale.setScalar(damp(g.scale.x, s, 3, dt));
      if (runtime.mode === "about") g.rotation.x = damp(g.rotation.x, 0.08, 2, dt);
      else g.rotation.x = damp(g.rotation.x, 0, 2, dt);
    }

    // Punto de anclaje de la línea guía: el borde derecho de la figura, algo por encima del centro.
    let band = anchorCache.current.get(target);
    if (!band) {
      band = anchorBand(getShape(target));
      anchorCache.current.set(target, band);
    }
    const edge = silhouetteEdge(band, group.current?.rotation.y ?? 0, scratch);
    anchorR.current = damp(anchorR.current, edge, 3, dt);
    probe.set(OBJECT_CENTER.x + anchorR.current, OBJECT_CENTER.y + ANCHOR_Y, OBJECT_CENTER.z).project(camera);
    runtime.anchor.x = (probe.x * 0.5 + 0.5) * size.width;
    runtime.anchor.y = (-probe.y * 0.5 + 0.5) * size.height;
    runtime.anchor.visible = state.reveal > 0.6 && probe.z < 1;
  });

  return (
    <group ref={group}>
      <points ref={points} geometry={geometry} material={material} frustumCulled={false} />
    </group>
  );
}
