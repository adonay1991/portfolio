"use client";

import { motion } from "framer-motion";

const expertiseData = [
	{
		title: "AI Architecture & Engineering",
		description: "Delivering production-ready AI systems in weeks, not months",
		items: [
			"LLM Orchestration & Fine-tuning",
			"RAG System Architecture",
			"Multi-agent Systems Design",
			"MLOps & Production Deployment",
		],
		metrics: "40% reduction in AI operational costs",
	},
	{
		title: "Enterprise Solutions",
		description: "Fast-tracking your AI initiatives with proven frameworks",
		items: [
			"Cognitive Search Platforms",
			"Intelligent Process Automation",
			"Enterprise Knowledge Systems",
			"AI-Powered Decision Support",
		],
		metrics: "85% automation in core processes",
	},
	{
		title: "Cloud & Infrastructure",
		description: "Building reliable foundations that scale with your needs",
		items: [
			"High-Performance Architecture",
			"Distributed AI Systems",
			"Cloud-native AI Solutions",
			"Production Infrastructure",
		],
		metrics: "99.9% system availability",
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
						Proven <span className="text-accent">Results</span>
					</h2>
					<p className="text-lg text-gray-400 font-light leading-relaxed">
						Fast-tracking your AI initiatives with battle-tested architectures
						and frameworks. Get your AI systems to production in weeks, not
						months, with measurable ROI from day one.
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
