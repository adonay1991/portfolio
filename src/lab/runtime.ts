import { session } from "./storage";

export type Mode = "gate" | "index" | "detail" | "about";

/**
 * Valores que cambian en cada fotograma y que comparten la escena 3D y el HUD.
 * Viven fuera del estado de React para no provocar renders a 60 fps.
 */
export interface LabRuntime {
  mode: Mode;
  active: number;
  /** Progreso de la entrada, de 0 a 1. */
  hold: number;
  entered: boolean;
  /**
   * Si al crear el runtime ya se había entrado en esta sesión (recarga, cambio de idioma).
   * Se fija aquí y no al montar la escena: en una primera visita con la red lenta la
   * entrada puede terminar antes de que llegue la escena, y aun así debe dibujarse.
   */
  settled: boolean;
  /** Puntero normalizado, de 0 a 1 en cada eje. */
  pointer: { x: number; y: number };
  /** Punto del objeto proyectado en pantalla, en píxeles, para la línea guía. */
  anchor: { x: number; y: number; visible: boolean };
  reducedMotion: boolean;
}

export function createRuntime(): LabRuntime {
  return {
    mode: "gate",
    active: 0,
    hold: 0,
    entered: false,
    // En el servidor no hay sessionStorage (devuelve null); en el cliente se lee al hidratar.
    settled: session.get(ENTERED_KEY) === "1",
    pointer: { x: 0.5, y: 0.5 },
    anchor: { x: 0, y: 0, visible: false },
    // Se lee al crear el estado (solo en el navegador), antes de que ningún hijo lo use.
    reducedMotion: typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches,
  };
}

export const ENTERED_KEY = "lab-entered";
export const ACTIVE_KEY = "lab-active";
