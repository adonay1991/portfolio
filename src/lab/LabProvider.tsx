"use client";

import { usePathname } from "next/navigation";
import { createContext, use, useCallback, useEffect, useLayoutEffect, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import { projectIndex, projects } from "@/content/projects";
import type { Locale } from "@/content/types";
import { ACTIVE_KEY, createRuntime, ENTERED_KEY, type LabRuntime, type Mode } from "./runtime";
import { session } from "./storage";

interface LabContextValue {
  lang: Locale;
  mode: Mode;
  active: number;
  setActive: (index: number) => void;
  entered: boolean;
  enter: () => void;
  runtime: LabRuntime;
}

const LabContext = createContext<LabContextValue | null>(null);

export function useLab() {
  const ctx = use(LabContext);
  if (!ctx) throw new Error("useLab fuera de LabProvider");
  return ctx;
}

function routeMode(pathname: string): Exclude<Mode, "gate"> {
  if (/\/work\/[^/]+/.test(pathname)) return "detail";
  if (/\/about\/?$/.test(pathname)) return "about";
  return "index";
}

const noopSubscribe = () => () => {};

/**
 * Si ya se entró en esta sesión. Se lee de sessionStorage, que sobrevive cuando el
 * layout se vuelve a montar al cambiar de idioma; en la hidratación se usa el valor del
 * servidor (false) y después el real, sin desajuste.
 */
function useStoredEntered() {
  return useSyncExternalStore(noopSubscribe, () => session.get(ENTERED_KEY) === "1", () => false);
}

export function LabProvider({ lang, children }: { lang: Locale; children: ReactNode }) {
  const pathname = usePathname();
  // Quien llega por un enlace a un proyecto o a Sobre mí no ve la entrada: la escena
  // nace ya asentada detrás del contenido.
  const [runtime] = useState(() => {
    const r = createRuntime();
    if (routeMode(pathname) !== "index") r.settled = true;
    return r;
  });
  const [chosen, setActive] = useState(0);
  // La puerta solo se enseña al llegar al índice; quien entra por un enlace a
  // un proyecto o a Sobre mí va directo al contenido.
  const [enteredNow, setEnteredNow] = useState(() => routeMode(pathname) !== "index");
  const stored = useStoredEntered();
  const entered = enteredNow || stored;

  const route = routeMode(pathname);
  const mode: Mode = entered ? route : "gate";
  // En una ficha, el proyecto activo lo dice la URL: así el HTML del servidor ya marca el bueno.
  const routeIndex = route === "detail" ? projectIndex(pathname.split("/").pop() ?? "") : -1;
  const active = routeIndex >= 0 ? routeIndex : chosen;

  runtime.mode = mode;
  runtime.active = active;
  runtime.entered = entered;

  // Al cambiar de idioma React vuelve a montar el layout y borra los atributos de <html>.
  // Se reponen antes del primer pintado para que ni la puerta ni el desenfoque parpadeen.
  useLayoutEffect(() => {
    const d = document.documentElement;
    d.dataset.js = "1";
    // En la hidratación de quien vuelve, el primer commit aún trae entered=false (valor del
    // servidor): el script de arranque ya marcó data-entered y eso manda, sin pasar por "gate".
    const isIn = entered || d.dataset.entered === "1";
    if (isIn) {
      session.set(ENTERED_KEY, "1");
      d.dataset.entered = "1";
    }
    const shown: Mode = isIn ? route : "gate";
    d.dataset.mode = shown;
    // Con la puerta delante, lo de detrás no se alcanza con el teclado ni con un lector de pantalla.
    for (const el of document.querySelectorAll<HTMLElement>("[data-gate-inert]")) el.inert = shown === "gate";
  }, [entered, route]);

  // El proyecto que se estaba mirando sobrevive al cambio de idioma.
  useLayoutEffect(() => {
    const saved = Number(session.get(ACTIVE_KEY));
    if (Number.isInteger(saved) && saved > 0 && saved < projects.length) setActive(saved);
  }, []);
  useEffect(() => {
    session.set(ACTIVE_KEY, String(active));
  }, [active]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      runtime.pointer.x = e.clientX / innerWidth;
      runtime.pointer.y = e.clientY / innerHeight;
    };
    addEventListener("pointermove", onMove, { passive: true });
    return () => removeEventListener("pointermove", onMove);
  }, [runtime]);

  const enter = useCallback(() => {
    session.set(ENTERED_KEY, "1");
    document.documentElement.dataset.entered = "1";
    setEnteredNow(true);
  }, []);

  const value = useMemo(
    () => ({ lang, mode, active, setActive, entered, enter, runtime }),
    [lang, mode, active, entered, enter, runtime],
  );

  return <LabContext value={value}>{children}</LabContext>;
}
