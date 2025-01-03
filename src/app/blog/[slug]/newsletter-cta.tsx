"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function NewsletterCTA() {
	const [email, setEmail] = useState("");
	const [status, setStatus] = useState<
		"idle" | "loading" | "success" | "error"
	>("idle");

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setStatus("loading");
		// Aquí iría la lógica de suscripción
		await new Promise((resolve) => setTimeout(resolve, 1000));
		setStatus("success");
	};

	return (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.6, delay: 0.6 }}
			className="relative overflow-hidden"
		>
			<div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-accent/10 to-transparent opacity-20" />
			<div className="glass p-8 rounded-2xl text-center mt-16 border border-accent/20">
				<motion.div
					initial={{ opacity: 0, y: 10 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 0.8 }}
					className="max-w-2xl mx-auto"
				>
					<h2 className="text-3xl font-display font-light text-white mb-4">
						Get AI Implementation Insights
					</h2>
					<p className="text-gray-400 mb-8 text-lg">
						Join other AI engineers and architects receiving monthly insights on
						building production-ready AI systems.{" "}
						<span className="text-accent">No spam, unsubscribe anytime.</span>
					</p>

					<form onSubmit={handleSubmit} className="relative">
						<div className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
							<div className="relative flex-1">
								<input
									type="email"
									placeholder="your@email.com"
									value={email}
									onChange={(e) => setEmail(e.target.value)}
									className="w-full px-4 py-3 bg-white/5 border border-accent/20 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:border-accent/40 focus:ring-1 focus:ring-accent/40"
									required
								/>
								{status === "error" && (
									<p className="absolute -bottom-6 left-0 text-sm text-red-400">
										Please enter a valid email address
									</p>
								)}
							</div>
							<button
								type="submit"
								disabled={status === "loading" || status === "success"}
								className="px-8 py-3 bg-accent text-black font-medium rounded-lg hover:bg-accent/90 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group"
							>
								<motion.span
									initial={false}
									animate={
										status === "loading"
											? { opacity: 0, y: -20 }
											: { opacity: 1, y: 0 }
									}
									className="block"
								>
									{status === "success" ? "Subscribed!" : "Subscribe"}
								</motion.span>
								{status === "loading" && (
									<motion.div
										initial={{ opacity: 0, y: 20 }}
										animate={{ opacity: 1, y: 0 }}
										className="absolute inset-0 flex items-center justify-center"
									>
										<svg
											className="animate-spin h-5 w-5"
											xmlns="http://www.w3.org/2000/svg"
											fill="none"
											viewBox="0 0 24 24"
										>
											<circle
												className="opacity-25"
												cx="12"
												cy="12"
												r="10"
												stroke="currentColor"
												strokeWidth="4"
											/>
											<path
												className="opacity-75"
												fill="currentColor"
												d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
											/>
										</svg>
									</motion.div>
								)}
							</button>
						</div>
					</form>

					<div className="mt-6 flex items-center justify-center gap-8 text-sm text-gray-500">
						<div className="flex items-center gap-2">
							<svg
								className="w-5 h-5 text-accent"
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
								/>
							</svg>
							<span>Monthly digest</span>
						</div>
						<div className="flex items-center gap-2">
							<svg
								className="w-5 h-5 text-accent"
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
								/>
							</svg>
							<span>Exclusive content</span>
						</div>
					</div>
				</motion.div>
			</div>
		</motion.div>
	);
}
