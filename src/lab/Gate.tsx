"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ui } from "@/content/site";
import { useLab } from "./LabProvider";

const INTRO_MS = 2200;
const INTRO_MS_REDUCED = 300;

/**
 * Entrada automática: la sala se dibuja sola y la puerta se funde. Un clic, un toque
 * o cualquier tecla la saltan. Solo se ve en la primera visita de la sesión.
 */
export function Gate() {
  const { lang, entered, enter, runtime } = useLab();
  const t = ui[lang];
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);
  const [percent, setPercent] = useState(0);
  const leavingRef = useRef(false);
  const [session, setSession] = useState("0x0000");

  useEffect(() => {
    setSession(`0x${Math.floor(Math.random() * 0xffff).toString(16).toUpperCase().padStart(4, "0")}`);
  }, []);

  /**
   * La clase `leaving` tiene que estar en el DOM antes de que `enter()` marque
   * `data-entered`: si no, la puerta pasa por `display: none` y el fundido no se ve.
   */
  const complete = useCallback(() => {
    if (leavingRef.current) return;
    leavingRef.current = true;
    runtime.hold = 1;
    flushSync(() => {
      setPercent(100);
      setLeaving(true);
    });
    // Síncrono: así el efecto que quita `inert` al contenido ya ha corrido al mover el foco.
    flushSync(enter);
    // Solo si nadie ha puesto el foco en otro sitio: el contenido queda listo para el teclado.
    if (document.activeElement === document.body) document.getElementById("contenido")?.focus({ preventScroll: true });
  }, [enter, runtime]);

  useEffect(() => {
    if (!leaving) return;
    const id = setTimeout(() => setGone(true), 1500);
    return () => clearTimeout(id);
  }, [leaving]);

  useEffect(() => {
    if (entered || leaving) return;
    let raf = 0;
    let last = performance.now();
    let elapsed = 0;
    const duration = runtime.reducedMotion ? INTRO_MS_REDUCED : INTRO_MS;
    const tick = (now: number) => {
      // Acotado: con la pestaña en segundo plano la entrada no se salta de golpe al volver.
      elapsed += Math.min(now - last, 50);
      last = now;
      const k = Math.min(1, elapsed / duration);
      runtime.hold = k * k * (3 - 2 * k);
      setPercent(Math.round(k * 100));
      if (k >= 1) {
        complete();
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [entered, leaving, complete, runtime]);

  // Saltar la entrada: cualquier tecla, clic o toque. Con `click` y no `pointerdown`: si
  // la puerta se apartara al apoyar el dedo, el clic que el móvil genera al levantarlo
  // caería en el enlace de debajo.
  useEffect(() => {
    if (entered || leaving) return;
    const skip = () => complete();
    addEventListener("keydown", skip);
    addEventListener("click", skip);
    return () => {
      removeEventListener("keydown", skip);
      removeEventListener("click", skip);
    };
  }, [entered, leaving, complete]);

  if (gone || (entered && !leaving)) return null;

  return (
    <div aria-hidden className={`gate fixed inset-0 z-50 flex-col items-center justify-center select-none ${leaving ? "leaving" : ""}`}>
      <Frame />
      <p className="readout absolute top-8 left-1/2 -translate-x-1/2 text-mute">
        {t.session} {session}-AR
      </p>
      <IntroGlyph progress={percent / 100} />
      <p className="readout caret mt-6 text-dim">{t.gate}</p>
      <p className="readout absolute bottom-8 left-1/2 -translate-x-1/2 text-mute tabular-nums">{percent}%</p>
    </div>
  );
}

function Frame() {
  const corner = "absolute size-1.5 bg-dim";
  return (
    <div className="pointer-events-none absolute inset-4 border border-line/60">
      <span className={`${corner} -top-[3px] -left-[3px]`} />
      <span className={`${corner} -top-[3px] -right-[3px]`} />
      <span className={`${corner} -bottom-[3px] -left-[3px]`} />
      <span className={`${corner} -right-[3px] -bottom-[3px]`} />
    </div>
  );
}

/** Un hexágono de puntos que se va llenando mientras carga la sala. */
function IntroGlyph({ progress }: { progress: number }) {
  const lit = Math.round(progress * GLYPH_DOTS.length);
  return (
    <svg width="104" height="112" viewBox="0 0 104 112" className="mb-2">
      <polygon points="52,4 98,30 98,82 52,108 6,82 6,30" fill="none" stroke="currentColor" className="text-line" strokeWidth="0.6" />
      {GLYPH_DOTS.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={i < lit ? 1.1 : 0.6} className={i < lit ? "fill-ink" : "fill-mute/50"} />
      ))}
    </svg>
  );
}

const GLYPH_DOTS: { x: number; y: number }[] = (() => {
  const dots: { x: number; y: number }[] = [];
  for (let r = 14; r >= 0; r--) {
    for (let c = 0; c < 13; c++) {
      const x = 10 + c * 6.5 + (r % 2) * 3.25;
      const y = 8 + r * 6.6;
      const dx = Math.abs(x - 52) / 44;
      const dy = Math.abs(y - 54) / 48;
      if (dx + dy * 0.55 > 1 || dy > 1) continue;
      dots.push({ x, y });
    }
  }
  return dots;
})();
