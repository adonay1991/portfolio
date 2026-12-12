import Link from "next/link";
import { projects } from "@/content/projects";
import { meta, person, ui } from "@/content/site";
import { hasLocale, type Locale } from "@/content/types";
import { notFound } from "next/navigation";
import { IndexView } from "@/lab/IndexView";

export default async function IndexPage({ params }: PageProps<"/[lang]">) {
  const raw = (await params).lang;
  if (!hasLocale(raw)) notFound();
  const lang: Locale = raw;
  const t = ui[lang];
  return (
    <>
      {/* Lo que leen los buscadores y los lectores de pantalla; la escena es decorativa. */}
      <div className="sr-only">
        <h1>
          {person.name} · {t.tagline}
        </h1>
        <p>{meta.description[lang]}</p>
        <h2>{t.projectsHeading}</h2>
        <ul>
          {projects.map((p) => (
            <li key={p.slug}>
              <Link href={`/${lang}/work/${p.slug}`} tabIndex={-1}>
                {p.title[lang]}: {p.headline[lang]}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <IndexView />
    </>
  );
}
