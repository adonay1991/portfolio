"use client";

import dynamic from "next/dynamic";
import { Component, useSyncExternalStore, type ReactNode } from "react";
import { useLab } from "./LabProvider";

const Scene = dynamic(() => import("./scene/Scene"), { ssr: false });

const BACKDROP = "h-full w-full bg-[radial-gradient(ellipse_at_50%_40%,#1a2233,#04060a_70%)]";

let webglCache: boolean | undefined;
function hasWebGL() {
  if (webglCache === undefined) {
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
      webglCache = !!gl;
      // La sonda no debe ocupar uno de los pocos contextos WebGL que da el navegador.
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      webglCache = false;
    }
  }
  return webglCache;
}
const noopSubscribe = () => () => {};

/** Si la escena falla (sin WebGL, contexto perdido sin remedio…) queda el fondo y la web sigue. */
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <div className={BACKDROP} /> : this.props.children;
  }
}

/** La escena 3D, fija detrás de todo. Es decorativa: no la leen los lectores de pantalla. */
export function Stage() {
  const { runtime, mode, active } = useLab();
  // En el servidor y en la hidratación se supone que hay WebGL; después se comprueba de verdad.
  const webgl = useSyncExternalStore(noopSubscribe, hasWebGL, () => true);

  return (
    <div aria-hidden data-gate-inert className="stage fixed inset-0 z-0 bg-void">
      {webgl ? (
        <SceneBoundary>
          <Scene runtime={runtime} rest={mode === "detail"} active={active} />
        </SceneBoundary>
      ) : (
        <div className={BACKDROP} />
      )}
    </div>
  );
}
