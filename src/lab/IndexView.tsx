"use client";

import Link from "next/link";
import { type CSSProperties, useEffect, useRef } from "react";
import { projects } from "@/content/projects";
import { ui } from "@/content/site";
import { useLab } from "./LabProvider";

function wrap(i: number) {
  return (i + projects.length) % projects.length;
}

export function IndexView() {
  const { lang, active, setActive, mode } = useLab();
  const t = ui[lang];
  const project = projects[active] ?? projects[0]!;
  const go = (delta: number) => setActive(wrap(active + delta));

  useEffect(() => {
    if (mode !== "index") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && e.target.closest("input,textarea")) return;
      // Alt+← es «Atrás» en el navegador: no se lo quitamos.
      if (e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return;
      if (e.key === "ArrowRight") setActive(wrap(active + 1));
      if (e.key === "ArrowLeft") setActive(wrap(active - 1));
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [mode, active, setActive]);

  // Deslizar en horizontal sobre la escena cambia de proyecto (no detrás de la puerta).
  useEffect(() => {
    if (mode !== "index") return;
    let x0: number | null = null;
    const down = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") x0 = e.clientX;
    };
    const up = (e: PointerEvent) => {
      if (x0 === null) return;
      const dx = e.clientX - x0;
      x0 = null;
      if (Math.abs(dx) > 50) setActive(wrap(active + (dx < 0 ? 1 : -1)));
    };
    const cancel = () => {
      x0 = null;
    };
    addEventListener("pointerdown", down, { passive: true });
    addEventListener("pointerup", up, { passive: true });
    addEventListener("pointercancel", cancel, { passive: true });
    return () => {
      removeEventListener("pointerdown", down);
      removeEventListener("pointerup", up);
      removeEventListener("pointercancel", cancel);
    };
  }, [mode, active, setActive]);

  // La rueda o el trackpad pasan de proyecto: un gesto, un paso. La inercia del trackpad
  // sigue mandando eventos durante un segundo, así que el bloqueo se alarga mientras lleguen.
  const wheelLock = useRef(0);
  useEffect(() => {
    if (mode !== "index") return;
    let acc = 0;
    let last = 0;
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return; // pellizco de zoom en el trackpad
      const now = performance.now();
      const scale = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1;
      const d = (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * scale;
      if (now - last > 200) acc = 0;
      last = now;
      if (now < wheelLock.current) {
        wheelLock.current = Math.max(wheelLock.current, now + 250);
        return;
      }
      acc += d;
      if (Math.abs(acc) < 40) return;
      wheelLock.current = now + 700;
      acc = 0;
      setActive(wrap(active + (d > 0 ? 1 : -1)));
    };
    addEventListener("wheel", onWheel, { passive: true });
    return () => removeEventListener("wheel", onWheel);
  }, [mode, active, setActive]);

  const href =`/${lang}/work/${project.slug}`;
  // Una palabra larga no se parte ("Automatizaciones"): el título baja de tamaño hasta que
  // su palabra más larga quepa en la ficha. Medio em por letra cubre la fuente con margen.
  const longest = Math.max(...project.title[lang].split(/\s+/).map((w) => w.length));
  const fit = { "--word": longest * 0.5 } as CSSProperties;

  return (
    <div className="hud-fade">
      <LeaderLine />

      {/* Escritorio: ficha a la derecha del objeto y flechas a los lados. */}
      <div className="pointer-events-none fixed inset-0 z-10 hidden wide:block">
        <div key={project.slug} data-card className="rise pointer-events-auto absolute top-[23%] left-[70%] max-w-[26vw]">
          <Tags category={project.category[lang]} year={project.year} />
          <h2 style={fit} className="display mt-3 text-[min(clamp(2.6rem,4.6vw,4.6rem),calc(26vw/var(--word)))] text-ink">
            {project.title[lang]}
          </h2>
          <Link href={href} className="readout mt-3 inline-block px-1 py-0.5 text-ink hover:bg-ink hover:text-void">
            → {t.view}
          </Link>
        </div>
        <Arrow dir={-1} label={t.prevLabel} onClick={() => go(-1)} className="top-1/2 left-[27%]" />
        <Arrow dir={1} label={t.nextLabel} onClick={() => go(1)} className="top-1/2 left-[71%]" />
      </div>

      {/* Móvil: título, etiquetas y controles abajo. */}
      <div className="fixed inset-x-5 bottom-6 z-10 wide:hidden">
        <div key={project.slug} className="rise">
          <h2 style={fit} className="display text-[min(3rem,calc((100vw-2.5rem)/var(--word)))] text-ink">
            {project.title[lang]}
          </h2>
          <div className="mt-3">
            <Tags category={project.category[lang]} year={project.year} />
          </div>
        </div>
        <div className="mt-6 flex gap-2">
          <MobileButton label={t.prevLabel} onClick={() => go(-1)}>
            ‹
          </MobileButton>
          <Link href={href} className="readout flex h-12 flex-1 items-center justify-center border border-dashed border-ink/40 text-ink">
            {t.view} →
          </Link>
          <MobileButton label={t.nextLabel} onClick={() => go(1)}>
            ›
          </MobileButton>
        </div>
        <div aria-hidden className="mt-4 flex gap-1.5">
          {projects.map((p, i) => (
            <span key={p.slug} className={`h-0.5 flex-1 ${i === active ? "bg-ink" : "bg-mute/40"}`} />
          ))}
        </div>
      </div>
    </div>
  );
}

function Tags({ category, year }: { category: string; year: string }) {
  return (
    <p className="readout flex flex-wrap gap-1.5 text-dim">
      <span className="border border-line px-1.5 py-0.5">{category}</span>
      <span className="border border-line px-1.5 py-0.5">{year}</span>
    </p>
  );
}

function Arrow({ dir, label, onClick, className }: { dir: 1 | -1; label: string; onClick: () => void; className: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`pointer-events-auto absolute -translate-y-1/2 cursor-pointer p-3 text-dim transition-colors hover:text-ink ${className}`}
    >
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1">
        {dir < 0 ? <path d="M12 4 5 11l7 7M18 4l-7 7 7 7" /> : <path d="m10 4 7 7-7 7M4 4l7 7-7 7" />}
      </svg>
    </button>
  );
}

function MobileButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="readout flex size-12 cursor-pointer items-center justify-center border border-dashed border-ink/40 text-base text-ink"
    >
      {children}
    </button>
  );
}

/** Línea que une el objeto 3D con la ficha, como una cota en un plano. */
function LeaderLine() {
  const { runtime } = useLab();
  const path = useRef<SVGPathElement>(null);
  const dot = useRef<SVGRectElement>(null);
  useEffect(() => {
    let raf = 0;
    // El mismo criterio que la variante `wide` de globals.css: solo con la ficha junto al objeto.
    const wide = matchMedia("(min-width: 64rem) and (min-aspect-ratio: 1/1)");
    const tick = () => {
      const card = document.querySelector<HTMLElement>("[data-card] h2");
      const p = path.current;
      const d = dot.current;
      if (p && d) {
        const a = runtime.anchor;
        if (card && a.visible && runtime.mode === "index" && wide.matches) {
          const r = card.getBoundingClientRect();
          const y = r.top + r.height * 0.45;
          const x = r.left - 14;
          const elbow = x - 130;
          p.setAttribute("d", `M${a.x},${a.y} L${elbow},${y} L${x},${y}`);
          d.setAttribute("x", String(a.x - 2.5));
          d.setAttribute("y", String(a.y - 2.5));
          p.style.opacity = "1";
          d.style.opacity = "1";
        } else {
          p.style.opacity = "0";
          d.style.opacity = "0";
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [runtime]);
  return (
    <svg aria-hidden className="pointer-events-none fixed inset-0 z-10 h-full w-full">
      <path ref={path} fill="none" stroke="white" strokeOpacity="0.7" strokeWidth="1" style={{ transition: "opacity 400ms" }} />
      <rect ref={dot} width="5" height="5" fill="white" style={{ transition: "opacity 400ms" }} />
    </svg>
  );
}
