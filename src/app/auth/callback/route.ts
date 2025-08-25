import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
	const requestUrl = new URL(request.url);
	const code = requestUrl.searchParams.get("code");
	const origin = requestUrl.origin;
	const redirectTo = requestUrl.searchParams.get("redirectTo") || "/dashboard";

	if (code) {
		const supabase = await createClient();
		const { error } = await supabase.auth.exchangeCodeForSession(code);
		
		if (!error) {
			// Verificar que el usuario autenticado sea el email autorizado
			const { data: { user } } = await supabase.auth.getUser();
			
			if (user && user.email === process.env.AUTHORIZED_EMAIL) {
				// Redirigir a la página solicitada o al dashboard
				return NextResponse.redirect(`${origin}${redirectTo}`);
			} else {
				// Si no es el email autorizado, cerrar sesión y redirigir
				await supabase.auth.signOut();
				return NextResponse.redirect(`${origin}/unauthorized`);
			}
		}
	}

	// Si hay error o no hay código, redirigir al login
	return NextResponse.redirect(`${origin}/login`);
}