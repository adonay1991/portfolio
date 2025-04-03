"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Send, CheckCircle2, XCircle } from "lucide-react";
import { useSiteContent } from "@/hooks/useSiteContent";

export default function BlogNewsletterSection() {
	const { blog } = useSiteContent();
	const [email, setEmail] = useState("");
	const [status, setStatus] = useState<
		"idle" | "loading" | "success" | "error"
	>("idle");
	const [isHovered, setIsHovered] = useState(false);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!email) return;

		setStatus("loading");
		try {
			// Simulated API call - replace with your actual newsletter subscription logic
			await new Promise((resolve) => setTimeout(resolve, 1000));
			setStatus("success");
			setEmail("");
		} catch (error) {
			setStatus("error");
		}
	};

	return (
		<motion.div
			className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-accent/5 via-accent/10 to-transparent border border-accent/20 shadow-lg shadow-accent/5"
				whileHover={{ 
					boxShadow: "0 20px 25px -5px rgba(0, 255, 163, 0.1), 0 10px 10px -5px rgba(0, 255, 163, 0.04)",
					borderColor: "rgba(0, 255, 163, 0.3)"
				}}
			onHoverStart={() => setIsHovered(true)}
			onHoverEnd={() => setIsHovered(false)}
		>
			{/* Background Animation */}
			<motion.div
				className="absolute inset-0 bg-gradient-to-r from-accent/0 via-accent/5 to-accent/0"
				animate={{
					x: isHovered ? ["0%", "100%"] : "0%",
				}}
				transition={{
					duration: 2,
					ease: "linear",
					repeat: Number.POSITIVE_INFINITY,
				}}
			/>

			<div className="relative p-8 sm:p-12">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5 }}
					viewport={{ once: true }}
					className="flex items-center gap-2 mb-4"
				>
					<Sparkles className="w-5 h-5 text-accent" />
					<span className="text-accent font-mono text-sm tracking-wider uppercase">
						{blog.newsletter.badge}
					</span>
				</motion.div>

				<motion.h3
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, delay: 0.1 }}
					viewport={{ once: true }}
					className="text-2xl sm:text-3xl font-display text-white mb-4"
				>
					{blog.newsletter.title}
				</motion.h3>

				<motion.p
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, delay: 0.2 }}
					viewport={{ once: true }}
					className="text-gray-400 mb-8 max-w-2xl"
				>
					{blog.newsletter.description}
				</motion.p>

				<motion.form
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, delay: 0.3 }}
					viewport={{ once: true }}
					onSubmit={handleSubmit}
					className="flex flex-col sm:flex-row gap-4 max-w-xl"
				>
					<div className="flex-grow relative">
						<input
							type="email"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							placeholder={blog.newsletter.emailPlaceholder}
							className="w-full px-4 py-3 bg-black/50 rounded-lg border border-accent/20 text-white placeholder:text-gray-500 focus:outline-none focus:border-accent/50 transition-colors duration-300"
							disabled={status === "loading" || status === "success"}
						/>
						<AnimatePresence>
							{status === "success" && (
								<motion.div
									initial={{ opacity: 0, scale: 0.8 }}
									animate={{ opacity: 1, scale: 1 }}
									exit={{ opacity: 0, scale: 0.8 }}
									className="absolute right-3 top-1/2 -translate-y-1/2"
								>
									<CheckCircle2 className="w-5 h-5 text-green-500" />
								</motion.div>
							)}
							{status === "error" && (
								<motion.div
									initial={{ opacity: 0, scale: 0.8 }}
									animate={{ opacity: 1, scale: 1 }}
									exit={{ opacity: 0, scale: 0.8 }}
									className="absolute right-3 top-1/2 -translate-y-1/2"
								>
									<XCircle className="w-5 h-5 text-red-500" />
								</motion.div>
							)}
						</AnimatePresence>
					</div>

					<motion.button
						type="submit"
						disabled={status === "loading" || status === "success"}
						className={`px-6 py-3 rounded-lg font-medium flex items-center justify-center gap-2 transition-all duration-300
              ${
								status === "success"
									? "bg-green-500/20 text-green-500 border border-green-500/30"
									: status === "error"
										? "bg-red-500/20 text-red-500 border border-red-500/30"
										: "bg-accent text-black hover:bg-accent-light"
							}`}
						whileHover={{ scale: 1.02 }}
						whileTap={{ scale: 0.98 }}
					>
						{status === "loading" ? (
							<motion.div
								animate={{ rotate: 360 }}
								transition={{
									duration: 1,
									repeat: Number.POSITIVE_INFINITY,
									ease: "linear",
								}}
							>
								<Send className="w-5 h-5" />
							</motion.div>
						) : status === "success" ? (
							blog.newsletter.successText
						) : status === "error" ? (
							blog.newsletter.errorText
						) : (
							<>
								<span>{blog.newsletter.buttonText}</span>
								<Send className="w-4 h-4" />
							</>
						)}
					</motion.button>
				</motion.form>

				{/* Social Proof */}
				<motion.div
					initial={{ opacity: 0 }}
					whileInView={{ opacity: 1 }}
					transition={{ duration: 0.5, delay: 0.4 }}
					viewport={{ once: true }}
					className="mt-6 text-sm text-gray-500"
				>
					{blog.newsletter.socialProof}
				</motion.div>
			</div>
		</motion.div>
	);
}
