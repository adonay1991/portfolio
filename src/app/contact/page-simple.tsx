"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Loader2, Check } from "lucide-react";
import Link from "next/link";
import { useConsoleArt } from "@/hooks/useConsoleArt";

export default function ContactPageSimple() {
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		company: "",
		message: "",
	});

	const [isSubmitting, setIsSubmitting] = useState(false);
	const [isSubmitted, setIsSubmitted] = useState(false);
	
	useConsoleArt("contact");

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		
		try {
			setIsSubmitting(true);
			
			// Send to API
			await fetch("/api/contact", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(formData),
			});
			
			setIsSubmitted(true);
		} catch (error) {
			console.error("Error:", error);
		} finally {
			setIsSubmitting(false);
		}
	};

	if (isSubmitted) {
		return (
			<main className="bg-[#0A0A0A] min-h-screen flex items-center justify-center px-4">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					className="max-w-md w-full text-center"
				>
					<div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6">
						<Check className="w-8 h-8 text-accent" />
					</div>
					<h2 className="text-2xl font-display font-light text-white mb-4">
						Thanks for reaching out
					</h2>
					<p className="text-gray-400 mb-8">
						I'll get back to you within 24-48 hours. 
						No automated responses, just real conversation.
					</p>
					<Link
						href="/"
						className="text-accent hover:text-accent-light transition-colors"
					>
						Back to home
					</Link>
				</motion.div>
			</main>
		);
	}

	return (
		<main className="bg-[#0A0A0A] min-h-screen">
			<div className="container px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
				<div className="max-w-2xl mx-auto">
					{/* Header */}
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6 }}
						className="mb-12"
					>
						<h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-light text-white mb-4">
							Let's talk
						</h1>
						<p className="text-lg text-gray-400">
							Tell me about your project. I typically respond within 24 hours.
						</p>
					</motion.div>

					{/* Form */}
					<motion.form
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6, delay: 0.1 }}
						onSubmit={handleSubmit}
						className="space-y-6"
					>
						{/* Name & Email Row */}
						<div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
							<div>
								<label htmlFor="name" className="block text-sm text-gray-400 mb-2">
									Name *
								</label>
								<input
									type="text"
									id="name"
									required
									value={formData.name}
									onChange={(e) => setFormData({ ...formData, name: e.target.value })}
									className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-accent transition-colors"
									placeholder="John Doe"
								/>
							</div>
							
							<div>
								<label htmlFor="email" className="block text-sm text-gray-400 mb-2">
									Email *
								</label>
								<input
									type="email"
									id="email"
									required
									value={formData.email}
									onChange={(e) => setFormData({ ...formData, email: e.target.value })}
									className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-accent transition-colors"
									placeholder="john@company.com"
								/>
							</div>
						</div>

						{/* Company (Optional) */}
						<div>
							<label htmlFor="company" className="block text-sm text-gray-400 mb-2">
								Company <span className="text-gray-600">(optional)</span>
							</label>
							<input
								type="text"
								id="company"
								value={formData.company}
								onChange={(e) => setFormData({ ...formData, company: e.target.value })}
								className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-accent transition-colors"
								placeholder="Acme Inc."
							/>
						</div>

						{/* Message */}
						<div>
							<label htmlFor="message" className="block text-sm text-gray-400 mb-2">
								How can I help? *
							</label>
							<textarea
								id="message"
								required
								rows={6}
								value={formData.message}
								onChange={(e) => setFormData({ ...formData, message: e.target.value })}
								className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-accent transition-colors resize-none"
								placeholder="Tell me about your project, challenges, or what you're looking to build..."
							/>
						</div>

						{/* Submit Button */}
						<div className="flex justify-between items-center">
							<p className="text-xs text-gray-500">
								* Required fields
							</p>
							
							<button
								type="submit"
								disabled={isSubmitting}
								className="px-8 py-3 bg-accent text-black font-medium rounded-lg hover:bg-accent-light transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
							>
								{isSubmitting ? (
									<>
										<Loader2 className="w-5 h-5 animate-spin" />
										<span>Sending...</span>
									</>
								) : (
									<>
										<span>Send message</span>
										<Send className="w-4 h-4" />
									</>
								)}
							</button>
						</div>
					</motion.form>

					{/* Alternative Contact */}
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ duration: 0.6, delay: 0.3 }}
						className="mt-16 pt-8 border-t border-white/5"
					>
						<p className="text-gray-400 text-sm">
							Prefer email? Reach me directly at{" "}
							<a
								href="mailto:contact@petruarakiss.com"
								className="text-accent hover:text-accent-light transition-colors"
							>
								contact@petruarakiss.com
							</a>
						</p>
					</motion.div>

					{/* What happens next - Simple version */}
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ duration: 0.6, delay: 0.4 }}
						className="mt-12 p-6 bg-white/5 border border-white/10 rounded-lg"
					>
						<h3 className="text-white font-medium mb-3">What happens next?</h3>
						<ol className="space-y-2 text-sm text-gray-400">
							<li>1. I'll review your message and get back within 24-48 hours</li>
							<li>2. If it's a good fit, we'll schedule a brief call to discuss details</li>
							<li>3. I'll send you a proposal with clear scope and pricing</li>
						</ol>
					</motion.div>
				</div>
			</div>
		</main>
	);
}