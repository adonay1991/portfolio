"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { projects } from "@/content/projects";
import { person, ui } from "@/content/site";
import { LOCALES } from "@/content/types";
import { useLab } from "./LabProvider";

export function Hud() {
  const { lang, mode, active, setActive } = useLab();
  const t = ui[lang];
  const router = useRouter();
  const inWork = mode !== "about";

  return (
    <div data-gate-inert className="hud-fade pointer-events-none fixed inset-0 z-20">
      {/* Sombra bajo el menú para que el texto que se desplaza no choque con él; en la ficha, en escritorio, cubre también la lista de proyectos. */}
      <div
        aria-hidden
        className={`absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-void from-50% via-void/85 to-transparent transition-opacity duration-700 ${mode === "detail" ? "wide:h-[300px] wide:from-[72%]" : ""} ${mode === "detail" || mode === "about" ? "opacity-100" : "opacity-0"}`}
      />
      <a href="#contenido" className="readout pointer-events-auto absolute top-2 left-2 -translate-y-20 bg-ink px-2 py-1 text-void focus:translate-y-0">
        {t.skip}
      </a>

      <nav aria-label={t.mainNav} className="readout pointer-events-auto absolute top-6 left-5 md:top-8 md:left-8">
        <p className="text-mute">{t.nav}</p>
        <ul className="mt-3 space-y-0.5">
          <li>
            <Link href={`/${lang}`} className={inWork ? "text-ink" : "text-mute hover:text-ink"}>
              {t.work}
              <span aria-hidden>,</span>
            </Link>
          </li>
          <li>
            <Link href={`/${lang}/about`} className={!inWork ? "text-ink" : "text-mute hover:text-ink"}>
              {t.about}
            </Link>
          </li>
        </ul>
      </nav>

      <nav aria-label={t.projectsHeading} className="readout pointer-events-auto absolute top-8 left-[148px] hidden wide:block">
        <p className="text-mute">{t.index}</p>
        <ul className="mt-3 space-y-0.5">
          {projects.map((p, i) => {
            const isActive = i === active && mode !== "about";
            const cls = `flex items-center gap-2 ${isActive ? "text-ink" : "text-mute hover:text-ink"}`;
            const marker = <span aria-hidden className={`size-1.5 ${isActive ? "bg-accent" : "bg-transparent"}`} />;
            if (mode === "detail") {
              return (
                <li key={p.slug}>
                  <Link href={`/${lang}/work/${p.slug}`} className={cls} aria-current={isActive ? "page" : undefined}>
                    {marker}
                    {p.title[lang]}
                  </Link>
                </li>
              );
            }
            return (
              <li key={p.slug}>
                <button
                  type="button"
                  className={`${cls} cursor-pointer uppercase`}
                  aria-pressed={isActive}
                  onClick={() => {
                    setActive(i);
                    if (mode === "about") router.push(`/${lang}`);
                  }}
                >
                  {marker}
                  {p.title[lang]}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <p className="readout absolute top-8 left-[62%] hidden text-mute xl:block">{t.tagline}</p>

      <div className="pointer-events-auto absolute top-6 right-5 flex items-center gap-4 md:top-8 md:right-8">
        <LangSwitch />
        {mode !== "about" ? (
          <Link
            href={`/${lang}/about`}
            className="readout border border-dashed border-ink/40 px-3.5 py-2.5 text-ink transition-colors hover:border-ink hover:bg-ink hover:text-void"
          >
            {t.cta} →
          </Link>
        ) : null}
      </div>

      <Ticks />

      {/* Solo en el índice: en la ficha y en Sobre mí se montaría sobre el texto que se desplaza. */}
      <div
        className={`readout absolute right-8 bottom-8 hidden items-center gap-12 text-mute ${mode === "index" ? "wide:flex" : ""}`}
      >
        <PointerReadout />
        <Clock />
      </div>
    </div>
  );
}

function LangSwitch() {
  const { lang } = useLab();
  const pathname = usePathname();
  const rest = pathname.replace(/^\/(es|en)(?=\/|$)/, "");
  return (
    <div className="readout flex items-center gap-1.5" role="group" aria-label={ui[lang].language}>
      {LOCALES.map((l, i) => (
        <span key={l} className="flex items-center gap-1.5">
          {i > 0 ? <span className="text-mute">/</span> : null}
          <Link
            href={`/${l}${rest}`}
            hrefLang={l}
            aria-current={l === lang ? "true" : undefined}
            className={l === lang ? "text-ink" : "text-mute hover:text-ink"}
          >
            {l}
          </Link>
        </span>
      ))}
    </div>
  );
}

/** Marcas verticales a la izquierda: una por proyecto, la activa más larga. */
function Ticks() {
  const { mode, active } = useLab();
  return (
    <div aria-hidden className="absolute top-1/2 left-8 hidden -translate-y-1/2 flex-col gap-2 wide:flex">
      {projects.map((p, i) => (
        <span
          key={p.slug}
          className={`w-0.5 transition-all duration-500 ${i === active && mode !== "about" ? "h-11 bg-ink" : "h-4 bg-mute/50"}`}
        />
      ))}
    </div>
  );
}

function PointerReadout() {
  const { runtime } = useLab();
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let raf = 0;
    let lx = -1;
    let ly = -1;
    const tick = () => {
      const { x, y } = runtime.pointer;
      if (ref.current && (x !== lx || y !== ly)) {
        ref.current.textContent = `X ${x.toFixed(3)} · Y ${y.toFixed(3)}`;
        lx = x;
        ly = y;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [runtime]);
  return (
    <span ref={ref} className="tabular-nums">
      X 0.500 · Y 0.500
    </span>
  );
}

function Clock() {
  const { lang } = useLab();
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("es-ES", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
      timeZone: person.timeZone,
    });
    const update = () => {
      if (ref.current) ref.current.textContent = fmt.format(new Date());
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <span>
      <span ref={ref} className="tabular-nums text-dim">
        --:--:--
      </span>{" "}
      {person.city[lang]}
    </span>
  );
}
