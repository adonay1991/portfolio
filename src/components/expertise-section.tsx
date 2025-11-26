"use client";

import { motion } from "framer-motion";

const expertiseData = [
	{
		title: "Frontend Architecture",
		description:
			"Designing scalable and maintainable component systems",
		items: [
			"Component-Driven Design",
			"Design System Implementation",
			"State Management Patterns",
			"Performance Optimization",
		],
		metrics: "Reduced development time by 40%",
	},
	{
		title: "Engineering Leadership",
		description: "Leading high-performance teams to delivery success",
		items: [
			"Technical Mentorship",
			"Code Review Standards",
			"Agile & Scrum Processes",
			"Team Growth & Culture",
		],
		metrics: "Increased team velocity by 25%",
	},
	{
		title: "Modern Web Stack",
		description: "Building cutting-edge applications with latest technologies",
		items: [
			"React & Next.js",
			"TypeScript Ecosystem",
			"Tailwind CSS",
			"Server-Side Rendering",
		],
		metrics: "100/100 Lighthouse Scores",
	},
];

export default function ExpertiseSection() {
	return (
		<section id="expertise" className="py-24 bg-secondary">
			<div className="container">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6 }}
					className="text-center max-w-3xl mx-auto mb-16"
				>
					<h2 className="font-display text-4xl lg:text-5xl font-light tracking-tight text-white mb-6">
						Technical <span className="text-accent">Expertise</span>
					</h2>
					<p className="text-lg text-gray-400 font-light leading-relaxed">
						With over 6 years of experience in frontend development and leadership.
						Specialized in building scalable architectures and high-performance teams
						that deliver exceptional user experiences.
					</p>
				</motion.div>

				<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
					{expertiseData.map((expertise, index) => (
						<motion.div
							key={expertise.title}
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.5, delay: index * 0.1 }}
							className="bg-[#1A1A1A] p-8 rounded-2xl border border-gray-800 hover:border-accent/50 transition-colors"
						>
							<h3 className="text-xl font-display text-white mb-3">
								{expertise.title}
							</h3>
							<p className="text-gray-400 text-sm mb-6">
								{expertise.description}
							</p>
							<ul className="space-y-3 mb-6">
								{expertise.items.map((item) => (
									<li
										key={item}
										className="text-gray-300 text-sm flex items-center"
									>
										<svg
											className="w-4 h-4 text-accent mr-2 flex-shrink-0"
											fill="none"
											viewBox="0 0 24 24"
											stroke="currentColor"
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
							<div className="pt-4 border-t border-gray-800">
								<p className="text-accent text-sm font-medium">
									{expertise.metrics}
								</p>
							</div>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}
