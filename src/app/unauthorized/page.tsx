import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShieldX } from "lucide-react";
import Link from "next/link";

export default function UnauthorizedPage() {
	return (
		<div className="min-h-screen flex items-center justify-center bg-background">
			<Card className="w-full max-w-md p-8">
				<div className="text-center space-y-6">
					<div className="flex justify-center">
						<ShieldX className="w-16 h-16 text-red-500" />
					</div>
					
					<div className="space-y-2">
						<h1 className="text-3xl font-bold tracking-tight">
							Acceso No Autorizado
						</h1>
						<p className="text-muted-foreground">
							Este sistema es privado y solo accesible para personal autorizado.
						</p>
					</div>

					<div className="space-y-4">
						<p className="text-sm text-muted-foreground">
							Si crees que esto es un error, contacta al administrador.
						</p>
						
						<Button asChild variant="outline" className="w-full">
							<Link href="/">
								Volver al inicio
							</Link>
						</Button>
					</div>
				</div>
			</Card>
		</div>
	);
}