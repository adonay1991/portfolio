import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { LogOut, User, Shield, Activity } from "lucide-react";

async function signOut() {
	"use server";
	const supabase = await createClient();
	await supabase.auth.signOut();
	redirect("/login");
}

export default async function DashboardPage() {
	const supabase = await createClient();
	
	const {
		data: { user },
	} = await supabase.auth.getUser();

	if (!user) {
		redirect("/login");
	}

	return (
		<div className="container mx-auto py-8">
			<div className="flex justify-between items-center mb-8">
				<h1 className="text-4xl font-bold">Admin Dashboard</h1>
				<form action={signOut}>
					<Button variant="outline" type="submit">
						<LogOut className="mr-2 h-4 w-4" />
						Cerrar Sesión
					</Button>
				</form>
			</div>

			<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
				<Card className="p-6">
					<div className="flex items-center space-x-4">
						<div className="p-3 bg-primary/10 rounded-lg">
							<User className="h-6 w-6 text-primary" />
						</div>
						<div>
							<p className="text-sm text-muted-foreground">Usuario Autenticado</p>
							<p className="text-lg font-semibold">{user.email}</p>
						</div>
					</div>
				</Card>

				<Card className="p-6">
					<div className="flex items-center space-x-4">
						<div className="p-3 bg-green-500/10 rounded-lg">
							<Shield className="h-6 w-6 text-green-500" />
						</div>
						<div>
							<p className="text-sm text-muted-foreground">Estado</p>
							<p className="text-lg font-semibold text-green-500">Sesión Activa</p>
						</div>
					</div>
				</Card>

				<Card className="p-6">
					<div className="flex items-center space-x-4">
						<div className="p-3 bg-blue-500/10 rounded-lg">
							<Activity className="h-6 w-6 text-blue-500" />
						</div>
						<div>
							<p className="text-sm text-muted-foreground">Último Acceso</p>
							<p className="text-lg font-semibold">
								{new Date().toLocaleDateString("es-ES")}
							</p>
						</div>
					</div>
				</Card>
			</div>

			<Card className="mt-8 p-6">
				<h2 className="text-2xl font-semibold mb-4">Analytics</h2>
				<div className="text-center text-muted-foreground py-8">
					<p className="text-lg mb-4">
						Analytics coming soon. Consider integrating with:
					</p>
					<ul className="space-y-2 max-w-md mx-auto">
						<li>
							<a
								href="https://posthog.com"
								target="_blank"
								rel="noopener noreferrer"
								className="text-primary hover:underline"
							>
								PostHog
							</a>{" "}
							- Open source product analytics with heatmaps
						</li>
						<li>
							<a
								href="https://plausible.io"
								target="_blank"
								rel="noopener noreferrer"
								className="text-primary hover:underline"
							>
								Plausible
							</a>{" "}
							- Privacy-focused analytics
						</li>
						<li>
							<a
								href="https://vercel.com/analytics"
								target="_blank"
								rel="noopener noreferrer"
								className="text-primary hover:underline"
							>
								Vercel Analytics
							</a>{" "}
							- Built for Next.js
						</li>
					</ul>
				</div>
			</Card>
		</div>
	);
}