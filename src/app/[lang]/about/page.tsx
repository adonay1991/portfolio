import type { Metadata } from "next";
import { about, person, ui } from "@/content/site";
import { hasLocale, type Locale } from "@/content/types";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/content/seo";
import { CopyEmail } from "@/lab/CopyEmail";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const raw = (await params).lang;
  if (!hasLocale(raw)) notFound();
  const lang: Locale = raw;
  return {
    title: ui[lang].about,
    ...pageMetadata({ lang, path: "/about", title: `${ui[lang].about} · ${person.name}`, description: about.headline[lang] }),
  };
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const raw = (await params).lang;
  if (!hasLocale(raw)) notFound();
  const lang: Locale = raw;
  const t = ui[lang];
  return (
    <div className="px-5 md:px-8 wide:ml-[58%] wide:px-0 wide:pr-10">
      <section className="relative flex min-h-dvh flex-col justify-end pt-28 pb-24 wide:justify-center wide:pt-0 wide:pb-0">
        {/* Sin columna lateral el texto cae sobre la figura: un velo desde abajo lo separa. */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 -mx-5 h-[78%] bg-gradient-to-t from-void via-void/85 to-transparent md:-mx-8 wide:hidden" />
        <p className="readout rise flex items-center gap-2.5 text-dim">
          <span aria-hidden className="size-1.5 bg-accent" />
          {about.status[lang]}
        </p>
        <h1 className="display rise mt-6 max-w-[16ch] text-[clamp(2.3rem,3.6vw,3.7rem)] text-ink [animation-delay:80ms]">
          {about.headline[lang]}
        </h1>
        <div className="rise mt-12 grid gap-8 [animation-delay:160ms]">
          <div>
            <p className="readout mb-3 text-mute">[ EMAIL ]</p>
            <CopyEmail />
          </div>
          <div>
            <p className="readout mb-3 text-mute">[ LINKEDIN ]</p>
            <a
              href={person.linkedin}
              target="_blank"
              rel="noopener"
              className="display block text-[clamp(1.15rem,1.7vw,1.6rem)] tracking-[-0.01em] break-all text-ink underline decoration-1 underline-offset-6 hover:text-accent"
            >
              {person.linkedinHandle}
            </a>
            <a href={person.linkedin} target="_blank" rel="noopener" className="readout mt-2 inline-block text-mute hover:text-ink">
              {t.profile} ↗
            </a>
          </div>
        </div>
        <p className="readout rise mt-16 text-dim [animation-delay:240ms]">↓ {t.scroll}</p>
      </section>

      <section className="-mx-5 max-w-[620px] bg-void/80 px-5 pt-10 pb-32 backdrop-blur-sm md:-mx-8 md:px-8 wide:-ml-10 wide:max-w-[600px] wide:pl-10 wide:pr-10">
        <p className="readout text-mute">{lang === "es" ? "[ QUIÉN ]" : "[ WHO ]"}</p>
        <div className="mt-6 space-y-5 text-[17px] leading-relaxed text-dim">
          {about.who[lang].map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        <div className="readout mt-14 grid gap-10 sm:grid-cols-2">
          <div>
            <p className="text-mute">{about.servicesTitle[lang]}</p>
            <ul className="mt-3 space-y-1 text-ink">
              {about.services[lang].map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-mute">{about.stackTitle[lang]}</p>
            <ul className="mt-3 space-y-1 text-ink">
              {about.stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="readout mt-14">
          <p className="text-mute">{about.pathTitle[lang]}</p>
          <ul className="mt-3 space-y-3">
            {about.path.map((step) => (
              <li key={step.years} className="grid grid-cols-[120px_1fr] gap-4">
                <span className="text-mute">{step.years}</span>
                <span className="text-ink">
                  {step.role[lang]} <span className="text-mute">· {step.where}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
