import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/content/seo";
import { meta, person, SITE_URL } from "@/content/site";
import { hasLocale, LOCALES, type Locale } from "@/content/types";
import { Gate } from "@/lab/Gate";
import { Hud } from "@/lab/Hud";
import { LabProvider } from "@/lab/LabProvider";
import { Stage } from "@/lab/Stage";
import { ENTERED_KEY } from "@/lab/runtime";
import "../globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

// Solo existen /es y /en: cualquier otro primer segmento (favicon.ico, wp-login.php…) es 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: "#05070b",
  colorScheme: "dark",
};

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const l: Locale = hasLocale(lang) ? lang : "es";
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: meta.title[l], template: `%s · ${person.name}` },
    ...pageMetadata({ lang: l, path: "", title: meta.title[l], description: meta.description[l] }),
  };
}

// Antes del primer pintado marca que hay JavaScript, si ya se entró en esta sesión y
// en qué vista se está, para que ni la puerta ni el HUD parpadeen. Al cambiar de idioma
// React vuelve a montar <html> y borra estos atributos: los repone LabProvider en un
// useLayoutEffect, antes de pintar.
const bootScript = `(function(){var d=document.documentElement,p=location.pathname,e=false;d.dataset.js='1';try{e=sessionStorage.getItem('${ENTERED_KEY}')==='1'}catch(_){}if(e)d.dataset.entered='1';d.dataset.mode=/\\/work\\/[^/]+/.test(p)?'detail':/\\/about\\/?$/.test(p)?'about':e?'index':'gate'})()`;

export default async function LangLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html lang={lang} className={`${geist.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <LabProvider lang={lang}>
          <Stage />
          <Hud />
          <main id="contenido" tabIndex={-1} data-gate-inert className="relative z-10 outline-none">
            {children}
          </main>
          <Gate />
        </LabProvider>
      </body>
    </html>
  );
}
