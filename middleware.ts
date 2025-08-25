import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

// Email autorizado - solo tú puedes hacer login
const AUTHORIZED_EMAIL = "hello@petruarakiss.com";

export async function middleware(request: NextRequest) {
	let supabaseResponse = NextResponse.next({
		request,
	});

	const supabase = createServerClient(
		process.env.NEXT_PUBLIC_SUPABASE_URL!,
		process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
		{
			cookies: {
				getAll() {
					return request.cookies.getAll();
				},
				setAll(cookiesToSet) {
					cookiesToSet.forEach(({ name, value }) =>
						request.cookies.set(name, value)
					);
					supabaseResponse = NextResponse.next({
						request,
					});
					cookiesToSet.forEach(({ name, value, options }) =>
						supabaseResponse.cookies.set(name, value, options)
					);
				},
			},
		}
	);

	// Refrescar sesión si existe
	const {
		data: { user },
	} = await supabase.auth.getUser();

	// Rutas protegidas
	const protectedPaths = ["/dashboard", "/admin"];
	const isProtectedPath = protectedPaths.some((path) =>
		request.nextUrl.pathname.startsWith(path)
	);

	// Si es ruta protegida y no hay usuario, redirigir a login
	if (isProtectedPath && !user) {
		const redirectUrl = request.nextUrl.clone();
		redirectUrl.pathname = "/login";
		redirectUrl.searchParams.set("redirectedFrom", request.nextUrl.pathname);
		return NextResponse.redirect(redirectUrl);
	}

	// Verificar que el usuario autenticado sea el email autorizado
	if (user && user.email !== AUTHORIZED_EMAIL) {
		await supabase.auth.signOut();
		const redirectUrl = request.nextUrl.clone();
		redirectUrl.pathname = "/unauthorized";
		return NextResponse.redirect(redirectUrl);
	}

	// Si está en login y ya está autenticado, redirigir a dashboard
	if (request.nextUrl.pathname === "/login" && user) {
		const redirectUrl = request.nextUrl.clone();
		redirectUrl.pathname = "/dashboard";
		return NextResponse.redirect(redirectUrl);
	}

	return supabaseResponse;
}

export const config = {
	matcher: [
		/*
		 * Match all request paths except:
		 * - _next/static (static files)
		 * - _next/image (image optimization files)
		 * - favicon.ico (favicon file)
		 * - public files (public folder)
		 * - api routes
		 */
		"/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$|api).*)",
	],
};