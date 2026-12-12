"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import type { LabRuntime, Mode } from "../runtime";
import { Architecture } from "./Architecture";
import { Effects } from "./Effects";
import { Particles } from "./Particles";
import { carry, damp, type SceneState } from "./shared";

type Shot = { pos: [number, number, number]; look: [number, number, number] };

/**
 * Encuadres de cámara por vista; en móvil la cámara se aleja para que quepa el objeto.
 * En Sobre mí, con la ventana menos apaisada que 16:10 la cámara retrocede para que la
 * figura no invada la lista lateral ni se corte por la izquierda.
 */
function shot(mode: Mode, aspect: number): Shot {
  const portrait = aspect < 1;
  switch (mode) {
    case "gate":
      return { pos: [0, 4.2, portrait ? 26 : 19], look: [0, 2.2, 0] };
    case "about": {
      // En vertical la figura sube a la mitad de arriba; el texto ocupa la de abajo.
      if (portrait) return { pos: [0, 2.6, 18], look: [0, -1.2, 0] };
      // Además baja un poco en pantalla, por debajo de la lista de proyectos.
      const back = Math.min(1.5, Math.max(1, 1.6 / aspect) ** 1.3);
      return { pos: [2.7, 2.7, 11.2 * back], look: [2.6, 2.7 + 2 * (back - 1), 0] };
    }
    default:
      return portrait ? { pos: [0, 2.6, 15.5], look: [0, 1.75, 0] } : { pos: [0, 1.9, 12.5], look: [0, 3.35, 0] };
  }
}

function Director({ runtime, state }: { runtime: LabRuntime; state: SceneState }) {
  const { camera, size } = useThree();
  const look = useMemo(() => new THREE.Vector3(0, 2.2, 0), []);
  const target = useMemo(() => new THREE.Vector3(), []);
  const lookTarget = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, rawDt) => {
    const dt = Math.min(rawDt, 0.05);
    if (state.snapCamera && runtime.mode !== "gate") {
      state.snapCamera = false;
      const s = shot(runtime.mode, size.width / size.height);
      camera.position.copy(carry.camera ? carry.camera.pos : target.set(...s.pos));
      look.copy(carry.camera ? carry.camera.look : lookTarget.set(...s.look));
    }
    const entered = runtime.entered;
    // En la puerta la sala solo se intuye; durante la entrada se dibuja en líneas.
    const revealTarget = entered ? 1 : 0.05 + runtime.hold * 0.25;
    state.reveal = damp(state.reveal, revealTarget, entered ? 1.4 : 6, dt);
    const linesTarget = entered ? 0.04 : 0.1 + runtime.hold * 0.75;
    state.lines = damp(state.lines, linesTarget, entered ? 0.9 : 8, dt);

    const s = shot(runtime.mode, size.width / size.height);
    target.set(...s.pos);
    lookTarget.set(...s.look);
    if (runtime.mode === "gate") target.z -= runtime.hold * 6;
    if (!runtime.reducedMotion && runtime.mode !== "gate") {
      target.x += (runtime.pointer.x - 0.5) * 0.9;
      target.y += (0.5 - runtime.pointer.y) * 0.45;
    }
    const speed = runtime.mode === "gate" ? 4 : 1.6;
    camera.position.set(
      damp(camera.position.x, target.x, speed, dt),
      damp(camera.position.y, target.y, speed, dt),
      damp(camera.position.z, target.z, speed, dt),
    );
    look.set(damp(look.x, lookTarget.x, speed, dt), damp(look.y, lookTarget.y, speed, dt), damp(look.z, lookTarget.z, speed, dt));
    camera.lookAt(look);
    // Para la escena que sustituya a esta al cambiar de idioma (no antes de asentarse:
    // tras una recarga, el encuadre de la puerta no es lo que se retoma).
    if (!state.snapCamera) {
      carry.camera ??= { pos: new THREE.Vector3(), look: new THREE.Vector3() };
      carry.camera.pos.copy(camera.position);
      carry.camera.look.copy(look);
    }
  }, -1);

  return null;
}

/** Fotogramas pintados y tiempo de animación detrás de una ficha antes de dejar la escena en reposo. */
const FRAMES_BEFORE_REST = 100;
const SECONDS_BEFORE_REST = 3;

/**
 * Detrás de una ficha la escena está desenfocada y pasa a "demand" cuando se cumplen
 * las dos condiciones: fotogramas reales (no un temporizador, que en un móvil lento
 * dispararía antes del primero) y tiempo de animación suficiente (en una pantalla de
 * 120 Hz, 100 fotogramas dejarían la cámara a medio camino). En "demand" R3F repinta
 * sola al cambiar de tamaño o girar el móvil.
 */
function Rest({ rest, active }: { rest: boolean; active: number }) {
  const setFrameloop = useThree((s) => s.setFrameloop);
  const frames = useRef(0);
  const elapsed = useRef(0);
  useEffect(() => {
    frames.current = 0;
    elapsed.current = 0;
    setFrameloop("always");
  }, [rest, active, setFrameloop]);
  useFrame((_, dt) => {
    if (!rest || frames.current < 0) return;
    frames.current += 1;
    elapsed.current += Math.min(dt, 0.05);
    if (frames.current >= FRAMES_BEFORE_REST && elapsed.current >= SECONDS_BEFORE_REST) {
      frames.current = -1;
      setFrameloop("demand");
    }
  });
  return null;
}

export default function Scene({ runtime, rest, active }: { runtime: LabRuntime; rest: boolean; active: number }) {
  // Quien ya entró en esta sesión (cambio de idioma, recarga) no vuelve a ver la entrada.
  const [state] = useState<SceneState>(() => {
    return runtime.settled
      ? { reveal: 1, lines: 0.04, snapCamera: true, snapShape: true }
      : { reveal: 0.05, lines: 0.1, snapCamera: false, snapShape: false };
  });
  const [mobile] = useState(() => typeof window !== "undefined" && Math.min(innerWidth, innerHeight) < 700);
  const count = mobile ? 14000 : 26000;

  return (
    <Canvas
      dpr={[1, mobile ? 1.25 : 1.75]}
      gl={{ antialias: false, powerPreference: mobile ? "default" : "high-performance", alpha: false }}
      camera={{ fov: 38, near: 0.1, far: 80, position: [0, 4.2, 19] }}
      onCreated={({ gl, scene }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 0.85;
        scene.background = new THREE.Color("#04060a");
        scene.fog = new THREE.FogExp2("#04060a", 0.052);
      }}
    >
      <Rest rest={rest} active={active} />
      <Director runtime={runtime} state={state} />
      <Architecture runtime={runtime} state={state} mobile={mobile} />
      <Particles runtime={runtime} state={state} count={count} />
      <Effects mobile={mobile} />
    </Canvas>
  );
}
