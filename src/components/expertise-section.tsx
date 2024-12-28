"use client";

import { motion } from "framer-motion";

const expertiseData = [
	{
		title: "AI & Machine Learning",
		items: [
			"Multi-agent Systems",
			"RAG Architectures",
			"LLM Integration",
			"Cognitive Systems",
		],
	},
	{
		title: "Cloud & Architecture",
		items: [
			"Event-driven Systems",
			"Distributed Computing",
			"AWS & Azure Solutions",
			"Infrastructure as Code",
		],
	},
	{
		title: "Software Engineering",
		items: [
			"Enterprise Platforms",
			"Full-stack Development",
			"System Design",
			"Security Architecture",
		],
	},
];

export default function ExpertiseSection() {
	return (
		<section id="expertise" className="py-24 bg-secondary">
			<div className="w-full max-w-screen-xl mx-auto px-8 md:px-12 lg:px-24">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6 }}
					className="text-center max-w-3xl mx-auto mb-16"
				>
					<h2 className="font-display text-4xl lg:text-5xl font-light tracking-tight text-white mb-6">
						Areas of <span className="text-accent">Expertise</span>
					</h2>
					<p className="text-lg text-gray-400 font-light leading-relaxed">
						Specialized in building intelligent systems that combine
						cutting-edge AI with robust cloud architecture and engineering
						practices.
					</p>
				</motion.div>

				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
					{expertiseData.map((category, index) => (
						<motion.div
							key={category.title}
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.6, delay: index * 0.2 }}
							className="glass p-8 rounded-2xl hover:border-accent transition-all duration-300"
						>
							<h3 className="text-2xl font-display font-light text-white mb-6">
								{category.title}
							</h3>
							<ul className="space-y-4">
								{category.items.map((item) => (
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
					))}
				</div>
			</div>
		</section>
	);
}
