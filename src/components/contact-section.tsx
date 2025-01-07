"use client";

import { motion } from "framer-motion";
import { useSiteContent } from "@/hooks/useSiteContent";

export default function ContactSection() {
	const { home } = useSiteContent();
	const { contact } = home;

	// Split title into parts for styling
	const titleParts = contact.title.split(" ");
	const firstWord = titleParts[0];
	const secondWord = titleParts[1];
	const restOfTitle = titleParts.slice(2).join(" ");

	return (
		<section id="contact" className="py-24 bg-[#0A0A0A]">
			<div className="container">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6 }}
					className="text-center max-w-3xl mx-auto mb-16"
				>
					<h2 className="font-display text-4xl lg:text-5xl font-light tracking-tight text-white mb-6">
						<span>{firstWord} </span>
						<span className="text-accent">{secondWord} </span>
						<span>{restOfTitle}</span>
					</h2>
					<p className="text-lg text-gray-400 font-light leading-relaxed">
						{contact.description}
					</p>
				</motion.div>

				<div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.6, delay: 0.2 }}
						className="glass p-8 rounded-2xl"
					>
						<h3 className="text-2xl font-display font-light text-white mb-6">
							{contact.getInTouch.title}
						</h3>
						<div className="space-y-4">
							<a
								href={contact.getInTouch.email.href}
								className="group flex items-center text-gray-400 hover:text-accent transition-colors duration-300"
							>
								<svg
									className="w-5 h-5 mr-3"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
									aria-hidden="true"
								>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
									/>
								</svg>
								<span className="font-light">
									{contact.getInTouch.email.text}
								</span>
							</a>
							<a
								href={contact.getInTouch.linkedin.href}
								target="_blank"
								rel="noopener noreferrer"
								className="group flex items-center text-gray-400 hover:text-accent transition-colors duration-300"
							>
								<svg
									className="w-5 h-5 mr-3"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
									aria-hidden="true"
								>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"
									/>
								</svg>
								<span className="font-light">
									{contact.getInTouch.linkedin.text}
								</span>
							</a>
						</div>
					</motion.div>

					<motion.div
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.6, delay: 0.4 }}
						className="glass p-8 rounded-2xl"
					>
						<h3 className="text-2xl font-display font-light text-white mb-6">
							{contact.availableFor.title}
						</h3>
						<ul className="space-y-4">
							{contact.availableFor.services.map((service: string) => (
								<li
									key={service}
									className="flex items-center text-gray-400 font-light"
								>
									<svg
										className="w-5 h-5 text-accent mr-3 flex-shrink-0"
										fill="none"
										stroke="currentColor"
										viewBox="0 0 24 24"
										aria-hidden="true"
									>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth={2}
											d="M9 12l2 2 4-4"
										/>
									</svg>
									{service}
								</li>
							))}
						</ul>
					</motion.div>
				</div>
			</div>
		</section>
	);
}
