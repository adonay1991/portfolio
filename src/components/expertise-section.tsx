"use client";

import { motion } from "framer-motion";

const expertiseData = [
	{
		title: "Multi-Agent Systems & RAG",
		description:
			"Building intelligent systems that reason, plan, and collaborate",
		items: [
			"Autonomous Agent Orchestration",
			"Advanced RAG Architectures",
			"Agent Communication Protocols",
			"Knowledge Integration Pipelines",
		],
		metrics: "60% reduction in processing time with 95% accuracy",
	},
	{
		title: "LLM Production Systems",
		description: "Enterprise-grade LLM implementations with cost optimization",
		items: [
			"Hybrid Deployment Strategies",
			"Efficient Prompt Engineering",
			"Performance Optimization",
			"Cost-effective Scaling",
		],
		metrics: "40% reduction in operational costs",
	},
	{
		title: "Enterprise AI Integration",
		description: "Seamless integration with existing enterprise systems",
		items: [
			"Legacy System Integration",
			"Security & Compliance",
			"Distributed Architecture",
			"Real-time Processing",
		],
		metrics: "99.9% uptime in production environments",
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
						AI <span className="text-accent">Expertise</span>
					</h2>
					<p className="text-lg text-gray-400 font-light leading-relaxed">
						Building on AI foundations since 2015 — from traditional ML to modern architectures.
						Specialized in creating production-ready AI systems that deliver measurable results
						through thoughtful design and technical excellence.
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
