"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Mail, Loader2, AlertCircle, CheckCircle } from "lucide-react";
import { useSearchParams } from "next/navigation";

export default function LoginPage() {
	const [email, setEmail] = useState("");
	const [loading, setLoading] = useState(false);
	const [message, setMessage] = useState<{
		type: "success" | "error";
		text: string;
	} | null>(null);
	const searchParams = useSearchParams();
	const redirectedFrom = searchParams.get("redirectedFrom");

	const handleLogin = async (e: React.FormEvent) => {
		e.preventDefault();
		setLoading(true);
		setMessage(null);

		// Verificar que sea el email autorizado
		const authorizedEmail = "hello@petruarakiss.com";
		if (email !== authorizedEmail) {
			setMessage({
				type: "error",
				text: "Acceso no autorizado. Este sistema es privado.",
			});
			setLoading(false);
			return;
		}

		const supabase = createClient();

		const { error } = await supabase.auth.signInWithOtp({
			email: email,
			options: {
				emailRedirectTo: `${window.location.origin}/auth/callback${
					redirectedFrom ? `?redirectTo=${redirectedFrom}` : ""
				}`,
			},
		});

		if (error) {
			setMessage({
				type: "error",
				text: error.message,
			});
		} else {
			setMessage({
				type: "success",
				text: "¡Magic link enviado! Revisa tu email.",
			});
			setEmail("");
		}

		setLoading(false);
	};

	return (
		<div className="min-h-screen flex items-center justify-center bg-background">
			<Card className="w-full max-w-md p-8">
				<div className="space-y-6">
					<div className="text-center">
						<h1 className="text-3xl font-bold tracking-tight">Admin Access</h1>
						<p className="text-muted-foreground mt-2">
							Sistema de acceso privado
						</p>
					</div>

					<form onSubmit={handleLogin} className="space-y-4">
						<div className="space-y-2">
							<label htmlFor="email" className="text-sm font-medium">
								Email
							</label>
							<Input
								id="email"
								type="email"
								placeholder="tu@email.com"
								value={email}
								onChange={(e) => setEmail(e.target.value)}
								required
								disabled={loading}
								className="w-full"
							/>
						</div>

						{message && (
							<div
								className={`flex items-center gap-2 p-3 rounded-md text-sm ${
									message.type === "success"
										? "bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400"
										: "bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400"
								}`}
							>
								{message.type === "success" ? (
									<CheckCircle className="w-4 h-4" />
								) : (
									<AlertCircle className="w-4 h-4" />
								)}
								<span>{message.text}</span>
							</div>
						)}

						<Button
							type="submit"
							disabled={loading}
							className="w-full"
						>
							{loading ? (
								<>
									<Loader2 className="mr-2 h-4 w-4 animate-spin" />
									Enviando...
								</>
							) : (
								<>
									<Mail className="mr-2 h-4 w-4" />
									Enviar Magic Link
								</>
							)}
						</Button>
					</form>

					<div className="text-center text-sm text-muted-foreground">
						<p>Solo personal autorizado</p>
					</div>
				</div>
			</Card>
		</div>
	);
}