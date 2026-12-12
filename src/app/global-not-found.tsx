import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

export const metadata: Metadata = {
  title: "404 · Adonay Rodríguez",
  robots: { index: false },
};

const copy = {
  es: { title: "Aquí no hay nada", other: "Nothing here", home: "← Inicio", otherHome: "← Home", otherLang: "en" },
  en: { title: "Nothing here", other: "Aquí no hay nada", home: "← Home", otherHome: "← Inicio", otherLang: "es" },
} as const;

/**
 * El layout raíz vive bajo [lang], así que el 404 no puede componerse con él: esta página
 * sustituye a todo el documento. El idioma lo pone el proxy en la cabecera x-locale.
 */
export default async function GlobalNotFound() {
  const lang = (await headers()).get("x-locale") === "en" ? "en" : "es";
  const t = copy[lang];
  return (
    <html lang={lang} className={`${geist.variable} ${geistMono.variable}`}>
      <body>
        <main className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-[radial-gradient(ellipse_at_50%_35%,#121a28,#04060a_65%)] px-6 text-center">
          <p className="readout text-mute">404</p>
          <h1 className="display text-5xl text-ink md:text-6xl">{t.title}</h1>
          <p className="display text-2xl text-dim" lang={t.otherLang}>
            {t.other}
          </p>
          <div className="mt-4 flex gap-3">
            <a href={`/${lang}`} className="readout border border-dashed border-ink/40 px-4 py-3 text-ink hover:bg-ink hover:text-void">
              {t.home}
            </a>
            <a
              href={`/${t.otherLang}`}
              hrefLang={t.otherLang}
              lang={t.otherLang}
              className="readout border border-dashed border-ink/40 px-4 py-3 text-ink hover:bg-ink hover:text-void"
            >
              {t.otherHome}
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
