"use client";

import { motion } from "framer-motion";

export default function ContactSection() {
	return (
		<section id="contact" className="py-24 bg-secondary">
			<div className="w-full max-w-screen-xl mx-auto px-8 md:px-12 lg:px-24">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6 }}
					className="text-center max-w-3xl mx-auto mb-16"
				>
					<h2 className="font-display text-4xl lg:text-5xl font-light tracking-tight text-white mb-6">
						Let's <span className="text-accent">Connect</span>
					</h2>
					<p className="text-lg text-gray-400 font-light leading-relaxed">
						I'm always interested in hearing about new projects and
						opportunities. Let's discuss how we can work together.
					</p>
				</motion.div>

				<div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.6, delay: 0.2 }}
						className="glass p-8 rounded-2xl"
					>
						<h3 className="text-2xl font-display font-light text-white mb-6">
							Get in Touch
						</h3>
						<div className="space-y-4">
							<a
								href="mailto:petruarakiss@gmail.com"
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
								<span className="font-light">petruarakiss@gmail.com</span>
							</a>
							<a
								href="https://linkedin.com/in/petruarakiss"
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
								<span className="font-light">LinkedIn Profile</span>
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
							Available For
						</h3>
						<ul className="space-y-4">
							{[
								"AI/ML Consulting",
								"System Architecture Design",
								"Technical Leadership",
								"Project Development",
							].map((item) => (
								<li
									key={item}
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
									{item}
								</li>
							))}
						</ul>
					</motion.div>
				</div>
			</div>
		</section>
	);
}
