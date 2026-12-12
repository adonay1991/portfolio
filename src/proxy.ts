import { NextResponse, type NextRequest } from "next/server";
import { localeRedirect } from "@/content/locale";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const target = localeRedirect(pathname, request.headers.get("accept-language"));
  if (target) {
    const url = request.nextUrl.clone();
    url.pathname = target;
    return NextResponse.redirect(url);
  }
  // El 404 global no recibe parámetros: le pasamos el idioma de la ruta en una cabecera.
  const headers = new Headers(request.headers);
  headers.set("x-locale", pathname.split("/")[1] ?? "es");
  return NextResponse.next({ request: { headers } });
}

export const config = {
  // Fuera: lo interno de Next y cualquier fichero (con punto: favicon.ico, robots.txt, icon.svg…).
  matcher: ["/((?!_next/|api/|.*\\..*).*)"],
};
