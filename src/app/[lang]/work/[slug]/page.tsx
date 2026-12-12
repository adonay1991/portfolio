import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projectIndex, projects } from "@/content/projects";
import { pageMetadata } from "@/content/seo";
import { person, ui } from "@/content/site";
import { hasLocale, LOCALES, type Locale } from "@/content/types";
import { ActivateProject } from "@/lab/ActivateProject";

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.flatMap((lang) => projects.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/work/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  if (!hasLocale(lang)) return {};
  return {
    title: p.title[lang],
    ...pageMetadata({ lang, path: `/work/${slug}`, title: `${p.title[lang]} · ${person.name}`, description: p.headline[lang] }),
  };
}

export default async function ProjectPage({ params }: PageProps<"/[lang]/work/[slug]">) {
  const { lang: rawLang, slug } = await params;
  if (!hasLocale(rawLang)) notFound();
  const lang: Locale = rawLang;
  const p = getProject(slug);
  if (!p) notFound();
  const t = ui[lang];
  const i = projectIndex(slug);
  const next = projects[(i + 1) % projects.length]!;

  return (
    <article className="px-5 pt-36 pb-24 md:px-8 md:pt-40 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:gap-16 lg:pt-[200px] wide:pt-[290px] wide:pl-[148px]">
      <ActivateProject index={i} />

      <header className="md:max-w-[600px] lg:max-w-[440px] lg:self-start [@media(min-height:980px)]:lg:sticky [@media(min-height:980px)]:lg:top-[200px] [@media(min-height:980px)]:wide:top-[290px]">
        <Link href={`/${lang}`} className="readout text-ink hover:text-accent">
          ← {t.toIndex}
        </Link>
        {/* Sin la lista lateral, el nombre del proyecto no saldría en ninguna parte. */}
        <p className="readout rise mt-8 flex items-center gap-2.5 text-ink wide:hidden">
          <span aria-hidden className="size-1.5 bg-accent" />
          {p.title[lang]}
        </p>
        <h1 className="display rise mt-4 wide:mt-8 text-[clamp(1.75rem,2.3vw,2.2rem)] leading-[1.08] text-ink">{p.headline[lang]}</h1>
        <p className="rise mt-6 text-base leading-relaxed text-dim [animation-delay:80ms]">{p.summary[lang]}</p>

        <dl className="readout rise mt-10 grid grid-cols-[110px_1fr] gap-y-2 [animation-delay:160ms]">
          <dt className="text-mute">{t.client}</dt>
          <dd className="text-ink">{p.client[lang]}</dd>
          <dt className="text-mute">{t.role}</dt>
          <dd className="text-ink">{p.role[lang]}</dd>
          <dt className="text-mute">{t.year}</dt>
          <dd className="text-ink">{p.year}</dd>
        </dl>

        <ul className="readout rise mt-8 flex flex-wrap gap-2.5 [animation-delay:220ms]">
          {p.tags.map((tag) => (
            <li key={tag} className="border border-line px-2.5 py-1 text-dim">
              {tag}
            </li>
          ))}
        </ul>

        {p.metric ? (
          <p className="rise mt-10 flex items-baseline gap-3 [animation-delay:280ms]">
            <span className="display text-5xl text-ink">{p.metric.value}</span>
            <span className="readout text-mute">{p.metric.label[lang]}</span>
          </p>
        ) : null}
      </header>

      <div className="mt-16 space-y-16 md:space-y-24 lg:mt-0">
        {p.sections.map((s, n) => (
          <section key={s.label.es} className="rise" style={{ animationDelay: `${200 + n * 90}ms` }}>
            <div className="panel-blur relative flex min-h-[300px] max-w-full flex-col justify-between gap-10 border border-line p-6 md:aspect-[16/10] md:min-h-auto md:p-9">
              <SectionGlyph n={n} />
              <p className="readout relative text-mute">
                {String(n + 1).padStart(2, "0")} / {String(p.sections.length).padStart(2, "0")}
              </p>
              <div className="relative max-w-[34rem]">
                <h2 className="display text-[clamp(1.7rem,2.6vw,2.6rem)] leading-[1.05] text-ink">{s.title[lang]}</h2>
                <p className="mt-4 text-[15px] leading-relaxed text-dim md:text-base">{s.body[lang]}</p>
              </div>
            </div>
            <p className="readout mt-3 flex justify-between text-dim">
              <span>{s.label[lang]}</span>
              <span className="text-mute">{String(n + 1).padStart(2, "0")}</span>
            </p>
          </section>
        ))}

        <section className="border-t border-line pt-12">
          <p className="display text-[clamp(1.8rem,3vw,2.8rem)] text-ink">{t.startTitle}</p>
          <Link
            href={`/${lang}/about`}
            className="readout mt-6 inline-block border border-dashed border-ink/40 px-4 py-3 text-ink hover:border-ink hover:bg-ink hover:text-void"
          >
            {t.start} →
          </Link>
          <Link href={`/${lang}/work/${next.slug}`} className="group mt-16 block">
            <span className="readout text-mute">{t.next}</span>
            <span className="display mt-2 block text-[clamp(2.4rem,5vw,4.5rem)] text-dim transition-colors group-hover:text-ink">
              {next.title[lang]} →
            </span>
          </Link>
        </section>
      </div>
    </article>
  );
}

/** Trama de fondo de cada panel: una retícula de puntos distinta por sección. */
function SectionGlyph({ n }: { n: number }) {
  const cols = 28;
  const rows = 17;
  const dots: { x: number; y: number; o: number }[] = [];
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const u = c / (cols - 1);
      const v = r / (rows - 1);
      const f =
        n === 0
          ? Math.sin(u * 9 + v * 3)
          : n === 1
            ? Math.cos(Math.hypot(u - 0.7, v - 0.4) * 18)
            : n === 2
              ? Math.sin(u * 5) * Math.cos(v * 7)
              : Math.sin((u + v) * 11);
      const o = Math.max(0, f) * u * 0.55;
      if (o > 0.04) dots.push({ x: 4 + u * 92, y: 4 + v * 92, o });
    }
  return (
    <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
      {dots.map((d, i) => (
        <rect key={i} x={d.x} y={d.y} width="0.35" height="0.55" fill="white" opacity={d.o} />
      ))}
    </svg>
  );
}
