"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { Reflector } from "three/examples/jsm/objects/Reflector.js";
import type { LabRuntime } from "../runtime";
import { concreteTexture, OBJECT_CENTER, perforatedTexture, type SceneState } from "./shared";

type Box = { p: [number, number, number]; s: [number, number, number]; kind?: "concrete" | "dark" };

const CEILING_Y = 7.2;

/** La sala: un atrio de hormigón con una losa suspendida sobre un estanque. */
const BOXES: Box[] = [
  // Pilares
  ...[-6, 6].flatMap((x) => [-5, 0.5, 6].map((z) => ({ p: [x, 6, z], s: [1.3, 12, 1.3] }) as Box)),
  // Entreplantas laterales
  { p: [-8.2, 4.4, -1], s: [3.2, 0.5, 16] },
  { p: [8.2, 4.4, -1], s: [3.2, 0.5, 16] },
  { p: [-8.2, 8.9, -1], s: [3.2, 0.5, 16] },
  { p: [8.2, 8.9, -1], s: [3.2, 0.5, 16] },
  // Muro del fondo con dos bandas de ventanas
  { p: [0, 1.25, -11], s: [26, 2.5, 0.8] },
  { p: [0, 4.7, -11], s: [26, 2.4, 0.8] },
  { p: [0, 10.5, -11], s: [26, 5.2, 0.8] },
  ...[-10.5, -7, -3.5, 0, 3.5, 7, 10.5].flatMap((x) => [
    { p: [x, 3, -11], s: [0.35, 1.2, 0.8] } as Box,
    { p: [x, 6.85, -11], s: [0.35, 2, 0.8] } as Box,
  ]),
  // Muros laterales
  { p: [-11, 6, -1], s: [0.8, 12, 22] },
  { p: [11, 6, -1], s: [0.8, 12, 22] },
  // Losa suspendida sobre el estanque
  { p: [0, CEILING_Y + 0.55, 0], s: [6.4, 1.1, 6.4], kind: "dark" },
  { p: [0, CEILING_Y + 2.6, 0], s: [1.2, 3, 1.2], kind: "dark" },
  // Borde del estanque
  { p: [0, 0.12, -2.75], s: [5.8, 0.24, 0.3] },
  { p: [0, 0.12, 2.75], s: [5.8, 0.24, 0.3] },
  { p: [-2.75, 0.12, 0], s: [0.3, 0.24, 5.2] },
  { p: [2.75, 0.12, 0], s: [0.3, 0.24, 5.2] },
  // Escalones y bancos
  { p: [-4.2, 0.2, 3.6], s: [2.4, 0.4, 1.6] },
  { p: [-4.2, 0.55, 2.4], s: [2.4, 1.1, 1.0] },
  { p: [4.4, 0.3, -2.6], s: [1.6, 0.6, 3.4] },
];

/** Tiras de luz cálida a ras de suelo, en la base de los pilares. */
const WARM: [number, number, number][] = [
  [-5.3, 0.06, -5],
  [-5.3, 0.06, 0.5],
  [5.3, 0.06, -5],
  [5.3, 0.06, 0.5],
];

interface Props {
  runtime: LabRuntime;
  state: SceneState;
  mobile: boolean;
}

export function Architecture({ runtime, state, mobile }: Props) {
  const { gl } = useThree();

  const concrete = useMemo(() => concreteTexture(), []);
  const perforated = useMemo(() => perforatedTexture(), []);

  const materials = useMemo(() => {
    const concreteMat = new THREE.MeshStandardMaterial({ color: "#8a919c", map: concrete, roughness: 0.94, metalness: 0 });
    const darkMat = new THREE.MeshStandardMaterial({ color: "#2b3038", map: concrete, roughness: 0.7, metalness: 0.2 });
    const floor = perforated.clone();
    floor.repeat.set(220, 220);
    floor.needsUpdate = true;
    const floorMat = new THREE.MeshStandardMaterial({ color: "#7d8796", map: floor, roughness: 0.55, metalness: 0.5 });
    const windowMat = new THREE.MeshBasicMaterial({ color: "#9fb6dc" });
    const warmMat = new THREE.MeshBasicMaterial({ color: "#ffb36b" });
    const edges = new THREE.LineBasicMaterial({ color: "#b9c8e6", transparent: true, opacity: 0.2, depthWrite: false });
    return { concreteMat, darkMat, floorMat, windowMat, warmMat, edges };
  }, [concrete, perforated]);

  const boxes = useMemo(() => {
    const geo = new THREE.BoxGeometry(1, 1, 1);
    const edgeGeo = new THREE.EdgesGeometry(geo);
    const cables = new THREE.BufferGeometry();
    cables.setAttribute(
      "position",
      new THREE.BufferAttribute(
        new Float32Array([-2.2, 2.2].flatMap((x) => [-2.2, 2.2].flatMap((z) => [x, 0.24, z, x, CEILING_Y, z]))),
        3,
      ),
    );
    return { geo, edgeGeo, cables };
  }, []);

  // Haz de luz que cae de la losa al estanque.
  const shaft = useMemo(() => {
    const geo = new THREE.CylinderGeometry(2.4, 2.7, CEILING_Y, 48, 1, true);
    const mat = new THREE.ShaderMaterial({
      uniforms: { uAlpha: { value: 0 }, uTime: { value: 0 } },
      vertexShader: /* glsl */ `
        varying vec3 vN; varying vec3 vView; varying float vH;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vN = normalize(mat3(modelMatrix) * normal);
          vView = normalize(cameraPosition - wp.xyz);
          vH = uv.y;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }`,
      fragmentShader: /* glsl */ `
        uniform float uAlpha; uniform float uTime;
        varying vec3 vN; varying vec3 vView; varying float vH;
        void main() {
          float facing = abs(dot(normalize(vN), normalize(vView)));
          // Por redondeo facing puede pasar de 1: pow con base negativa da NaN y el bloom
          // lo extiende a toda la imagen (un fotograma en negro).
          float edge = pow(max(1.0 - facing, 0.0), 1.6);
          float soft = facing * 0.35;
          float fade = smoothstep(0.0, 0.35, vH) * (0.45 + 0.55 * vH);
          gl_FragColor = vec4(vec3(0.62, 0.72, 0.95), (edge * 0.5 + soft) * fade * uAlpha);
        }`,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });
    return { geo, mat };
  }, []);

  // Rejilla de LED bajo la losa.
  const leds = useMemo(() => {
    const n = mobile ? 30 : 44;
    const pos = new Float32Array(n * n * 3);
    const seed = new Float32Array(n * n);
    let k = 0;
    for (let i = 0; i < n; i++)
      for (let j = 0; j < n; j++) {
        pos[k * 3] = -2.9 + (5.8 * i) / (n - 1);
        pos[k * 3 + 1] = CEILING_Y - 0.02;
        pos[k * 3 + 2] = -2.9 + (5.8 * j) / (n - 1);
        seed[k] = Math.random();
        k++;
      }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
    const mat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uAlpha: { value: 0 }, uPixelRatio: { value: 1 } },
      vertexShader: /* glsl */ `
        attribute float aSeed; uniform float uTime; uniform float uPixelRatio; varying float vB;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          float wave = sin(position.x * 1.3 + position.z * 0.9 - uTime * 1.2);
          vB = 0.45 + 0.35 * wave + 0.4 * step(0.985, fract(aSeed * 91.0 + uTime * 0.25));
          gl_PointSize = 22.0 * uPixelRatio / -mv.z;
        }`,
      fragmentShader: /* glsl */ `
        uniform float uAlpha; varying float vB;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          if (d > 0.5) discard;
          gl_FragColor = vec4(vec3(0.85, 0.9, 1.0) * vB * 0.9, smoothstep(0.5, 0.1, d) * uAlpha);
        }`,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    return { geo, mat };
  }, [mobile]);

  // Polvo en suspensión dentro del haz.
  const dust = useMemo(() => {
    const n = mobile ? 500 : 1200;
    const pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.sqrt(Math.random()) * 4.2;
      pos[i * 3] = Math.cos(a) * r;
      pos[i * 3 + 1] = Math.random() * CEILING_Y;
      pos[i * 3 + 2] = Math.sin(a) * r;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uAlpha: { value: 0 }, uPixelRatio: { value: 1 }, uHeight: { value: CEILING_Y } },
      vertexShader: /* glsl */ `
        uniform float uTime; uniform float uPixelRatio; uniform float uHeight; varying float vA;
        void main() {
          vec3 p = position;
          p.y = mod(p.y + uTime * 0.08, uHeight);
          p.x += sin(uTime * 0.3 + position.z * 2.0) * 0.15;
          p.z += cos(uTime * 0.25 + position.x * 2.0) * 0.15;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          vA = smoothstep(0.0, 0.8, p.y) * smoothstep(uHeight, uHeight - 1.0, p.y) * (1.0 - smoothstep(2.4, 4.2, length(p.xz)));
          gl_PointSize = 9.0 * uPixelRatio / -mv.z;
        }`,
      fragmentShader: /* glsl */ `
        uniform float uAlpha; varying float vA;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          if (d > 0.5) discard;
          gl_FragColor = vec4(vec3(0.8, 0.86, 1.0), smoothstep(0.5, 0.0, d) * vA * uAlpha * 0.6);
        }`,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    return { geo, mat };
  }, [mobile]);

  // Estanque: un espejo de agua oscuro con ondas suaves.
  const pool = useMemo(() => {
    const size = mobile ? 128 : 512;
    const r = new Reflector(new THREE.PlaneGeometry(5.2, 5.2), {
      textureWidth: size,
      textureHeight: size,
      clipBias: 0.003,
      color: 0x8094b8,
      shader: {
        name: "PoolShader",
        uniforms: {
          color: { value: null },
          tDiffuse: { value: null },
          textureMatrix: { value: null },
          uTime: { value: 0 },
          uReveal: { value: 0 },
        },
        vertexShader: /* glsl */ `
          uniform mat4 textureMatrix; varying vec4 vUv; varying vec2 vLocal;
          #include <common>
          #include <logdepthbuf_pars_vertex>
          void main() {
            vUv = textureMatrix * vec4(position, 1.0);
            vLocal = position.xy;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            #include <logdepthbuf_vertex>
          }`,
        fragmentShader: /* glsl */ `
          uniform vec3 color; uniform sampler2D tDiffuse; uniform float uTime; uniform float uReveal;
          varying vec4 vUv; varying vec2 vLocal;
          #include <logdepthbuf_pars_fragment>
          void main() {
            #include <logdepthbuf_fragment>
            vec2 w = vec2(
              sin(vLocal.y * 9.0 + uTime * 0.9) + sin(length(vLocal) * 14.0 - uTime * 1.6),
              cos(vLocal.x * 11.0 - uTime * 0.7) + cos(length(vLocal) * 12.0 - uTime * 1.3)
            ) * 0.006;
            vec4 uv = vUv;
            uv.xy += w * uv.w;
            vec4 base = texture2DProj(tDiffuse, uv);
            vec3 tint = base.rgb * color * 0.75 + vec3(0.006, 0.008, 0.014);
            gl_FragColor = vec4(tint * uReveal, 1.0);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }`,
      },
    });
    r.rotation.x = -Math.PI / 2;
    r.position.set(0, 0.04, 0);
    return r;
  }, [mobile]);

  const lights = useMemo(() => {
    const ambient = new THREE.HemisphereLight("#5b6f96", "#05070a", 0.5);
    const spot = new THREE.SpotLight("#d6e2ff", 220, 18, 0.62, 0.85, 1.6);
    spot.position.set(0, CEILING_Y - 0.1, 0);
    spot.target.position.set(0, 0, 0);
    const core = new THREE.PointLight("#9db7ff", 14, 10, 1.6);
    core.position.copy(OBJECT_CENTER);
    const back = new THREE.DirectionalLight("#7f93bd", 0.6);
    back.position.set(-3, 6, -14);
    const warm = WARM.map((p) => {
      const l = new THREE.PointLight("#ffae63", 6, 5.5, 1.8);
      l.position.set(p[0], 0.5, p[2]);
      return l;
    });
    const base = { ambient: 0.22, spot: 70, core: 5, back: 0.35, warm: 4 };
    return { ambient, spot, core, back, warm, base };
  }, []);

  useEffect(
    () => () => {
      concrete.dispose();
      perforated.dispose();
      materials.floorMat.map?.dispose();
      Object.values(materials).forEach((m) => m.dispose());
      boxes.geo.dispose();
      boxes.edgeGeo.dispose();
      boxes.cables.dispose();
      shaft.geo.dispose();
      shaft.mat.dispose();
      leds.geo.dispose();
      leds.mat.dispose();
      dust.geo.dispose();
      dust.mat.dispose();
      pool.dispose();
    },
    [concrete, perforated, materials, boxes, shaft, leds, dust, pool],
  );

  useFrame((_, dt) => {
    const r = state.reveal;
    const pr = gl.getPixelRatio();
    lights.ambient.intensity = lights.base.ambient * r;
    lights.spot.intensity = lights.base.spot * r;
    lights.core.intensity = lights.base.core * r * (runtime.mode === "about" ? 0.6 : 1);
    lights.back.intensity = lights.base.back * r;
    for (const l of lights.warm) l.intensity = lights.base.warm * r;
    materials.windowMat.color.setRGB(0.035 * r, 0.045 * r, 0.065 * r);
    materials.warmMat.color.setRGB(1.0 * r, 0.7 * r, 0.42 * r);
    materials.edges.opacity = state.lines;
    shaft.mat.uniforms.uAlpha!.value = 0.04 * r;
    leds.mat.uniforms.uAlpha!.value = Math.max(r, state.lines * 0.4);
    leds.mat.uniforms.uTime!.value += dt;
    leds.mat.uniforms.uPixelRatio!.value = pr;
    dust.mat.uniforms.uAlpha!.value = r;
    dust.mat.uniforms.uTime!.value += runtime.reducedMotion ? 0 : dt;
    dust.mat.uniforms.uPixelRatio!.value = pr;
    const u = (pool.material as THREE.ShaderMaterial).uniforms;
    u.uTime!.value += dt;
    u.uReveal!.value = r;
  });

  return (
    <group>
      <primitive object={lights.ambient} />
      <primitive object={lights.spot} />
      <primitive object={lights.spot.target} />
      <primitive object={lights.core} />
      <primitive object={lights.back} />
      {lights.warm.map((l, i) => (
        <primitive key={i} object={l} />
      ))}

      <mesh rotation-x={-Math.PI / 2} material={materials.floorMat}>
        <planeGeometry args={[60, 60]} />
      </mesh>
      <gridHelper args={[60, 20, "#3a4558", "#1c2330"]} position-y={0.005} />

      {BOXES.map((b, i) => (
        <group key={i} position={b.p} scale={b.s}>
          <mesh geometry={boxes.geo} material={b.kind === "dark" ? materials.darkMat : materials.concreteMat} />
          <lineSegments geometry={boxes.edgeGeo} material={materials.edges} />
        </group>
      ))}

      {/* Luz exterior que entra por las bandas de ventanas */}
      <mesh position={[0, 3, -11.45]} material={materials.windowMat}>
        <planeGeometry args={[26, 1.2]} />
      </mesh>
      <mesh position={[0, 6.85, -11.45]} material={materials.windowMat}>
        <planeGeometry args={[26, 2]} />
      </mesh>

      {WARM.map((p, i) => (
        <mesh key={i} position={p} material={materials.warmMat}>
          <boxGeometry args={[1.0, 0.06, 0.06]} />
        </mesh>
      ))}

      {/* Tensores de la cámara de cristal, de la losa al estanque */}
      <lineSegments geometry={boxes.cables} material={materials.edges} />

      <mesh geometry={shaft.geo} material={shaft.mat} position={[0, CEILING_Y / 2, 0]} />
      <points geometry={leds.geo} material={leds.mat} frustumCulled={false} />
      <points geometry={dust.geo} material={dust.mat} frustumCulled={false} />
      <primitive object={pool} />
    </group>
  );
}
