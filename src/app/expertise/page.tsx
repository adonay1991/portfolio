"use client";

import { motion } from "framer-motion";

const expertiseAreas = [
	{
		title: "Large Language Models (LLMs)",
		description:
			"Enterprise-grade LLM implementations focusing on production reliability, cost optimization, and measurable business impact.",
		capabilities: [
			"Production-ready LLM architectures",
			"Prompt engineering & optimization",
			"Fine-tuning for domain specificity",
			"Efficient token usage strategies",
			"Cost-effective scaling solutions",
		],
		metrics: {
			performance: "99.99% uptime",
			cost: "65% cost reduction",
			scale: "100k+ daily requests",
		},
	},
	{
		title: "Retrieval-Augmented Generation (RAG)",
		description:
			"Custom RAG systems that enhance enterprise knowledge retrieval while maintaining security and performance standards.",
		capabilities: [
			"Vector database optimization",
			"Context window management",
			"Hybrid search architectures",
			"Enterprise data integration",
			"Real-time updating systems",
		],
		metrics: {
			accuracy: "40% improvement",
			response: "Sub-second latency",
			coverage: "Multi-department scale",
		},
	},
	{
		title: "AI Infrastructure & MLOps",
		description:
			"Scalable, production-first AI infrastructure designed for enterprise requirements and operational excellence.",
		capabilities: [
			"Model deployment pipelines",
			"Performance monitoring",
			"Resource optimization",
			"A/B testing frameworks",
			"Automated scaling systems",
		],
		metrics: {
			deployment: "80% faster releases",
			efficiency: "45% cost reduction",
			reliability: "99.9% availability",
		},
	},
	{
		title: "Enterprise AI Integration",
		description:
			"Seamless integration of AI systems into existing enterprise architectures with focus on security and scalability.",
		capabilities: [
			"Legacy system integration",
			"API design & optimization",
			"Security compliance",
			"Data pipeline automation",
			"Async processing systems",
		],
		metrics: {
			integration: "35% faster deployment",
			security: "Zero security incidents",
			scale: "Enterprise-wide adoption",
		},
	},
];

const workMethodology = [
	{
		phase: "Discovery & Planning",
		description:
			"Comprehensive documentation-first approach to understand requirements and define clear success metrics.",
		elements: [
			"Detailed requirements documentation",
			"Architecture design documents",
			"Success metrics definition",
			"Risk assessment reports",
			"Timeline & milestone planning",
		],
	},
	{
		phase: "Async Implementation",
		description:
			"Structured, async-first development process with clear communication and progress tracking.",
		elements: [
			"Daily written updates",
			"Documented decision logs",
			"Clear milestone tracking",
			"Async review processes",
			"Comprehensive documentation",
		],
	},
	{
		phase: "Quality & Performance",
		description:
			"Rigorous testing and optimization focused on production reliability and performance.",
		elements: [
			"Automated testing suites",
			"Performance benchmarks",
			"Security audits",
			"Cost optimization",
			"Scalability testing",
		],
	},
	{
		phase: "Knowledge Transfer",
		description:
			"Detailed documentation and training to ensure long-term success and system maintainability.",
		elements: [
			"System documentation",
			"Training materials",
			"Best practices guides",
			"Maintenance playbooks",
			"Future roadmap planning",
		],
	},
];

export default function ExpertisePage() {
	return (
		<main className="bg-[#0A0A0A] min-h-screen">
			<section className="py-24">
				<div className="container">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6 }}
						className="max-w-5xl mx-auto"
					>
						{/* Header */}
						<div className="mb-16">
							<motion.h1
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.6, delay: 0.2 }}
								className="text-5xl lg:text-6xl font-display font-light tracking-tight text-white mb-6"
							>
								AI Expertise
							</motion.h1>
							<motion.div
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.6, delay: 0.3 }}
								className="text-lg text-gray-400 max-w-3xl"
							>
								Specialized in enterprise-grade AI solutions with a focus on
								production reliability, measurable impact, and efficient async
								collaboration.
							</motion.div>
						</div>

						{/* Expertise Areas */}
						<div className="space-y-16">
							<div className="grid gap-8">
								{expertiseAreas.map((area, index) => (
									<motion.div
										key={area.title}
										initial={{ opacity: 0, y: 20 }}
										animate={{ opacity: 1, y: 0 }}
										transition={{
											duration: 0.6,
											delay: 0.4 + index * 0.1,
										}}
										className="glass p-8 rounded-2xl border border-transparent hover:border-accent/30 transition-all duration-300"
									>
										<h2 className="text-2xl font-display font-light text-white mb-4">
											{area.title}
										</h2>
										<p className="text-gray-400 mb-6">{area.description}</p>

										{/* Capabilities */}
										<div className="grid md:grid-cols-2 gap-8">
											<div>
												<h3 className="text-lg text-white mb-3">
													Capabilities
												</h3>
												<ul className="space-y-2">
													{area.capabilities.map((capability) => (
														<li
															key={capability}
															className="flex items-center gap-2 text-gray-400"
														>
															<span className="text-accent">•</span>
															{capability}
														</li>
													))}
												</ul>
											</div>

											{/* Metrics */}
											<div>
												<h3 className="text-lg text-white mb-3">Key Metrics</h3>
												<ul className="space-y-2">
													{Object.entries(area.metrics).map(([key, value]) => (
														<li
															key={key}
															className="flex items-center gap-2 text-gray-400"
														>
															<span className="text-accent">•</span>
															<span className="capitalize">
																{key}:{" "}
																<span className="text-white">{value}</span>
															</span>
														</li>
													))}
												</ul>
											</div>
										</div>
									</motion.div>
								))}
							</div>

							{/* Work Methodology */}
							<motion.div
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.6, delay: 0.8 }}
							>
								<h2 className="text-3xl font-display font-light text-white mb-8">
									Work Methodology
								</h2>
								<div className="grid md:grid-cols-2 gap-8">
									{workMethodology.map((phase, index) => (
										<motion.div
											key={phase.phase}
											initial={{ opacity: 0, y: 20 }}
											animate={{ opacity: 1, y: 0 }}
											transition={{
												duration: 0.6,
												delay: 0.9 + index * 0.1,
											}}
											className="glass p-8 rounded-2xl border border-transparent hover:border-accent/30 transition-all duration-300"
										>
											<h3 className="text-xl font-display font-light text-white mb-4">
												{phase.phase}
											</h3>
											<p className="text-gray-400 mb-6">{phase.description}</p>
											<ul className="space-y-2">
												{phase.elements.map((element) => (
													<li
														key={element}
														className="flex items-center gap-2 text-gray-400"
													>
														<span className="text-accent">•</span>
														{element}
													</li>
												))}
											</ul>
										</motion.div>
									))}
								</div>
							</motion.div>

							{/* Call to Action */}
							<motion.div
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.6, delay: 1.2 }}
								className="glass p-8 rounded-2xl text-center mt-16"
							>
								<h2 className="text-2xl font-display font-light text-white mb-4">
									Ready to Build Something Impactful?
								</h2>
								<p className="text-gray-400 mb-8">
									Let's discuss how we can implement production-ready AI
									solutions for your enterprise needs.
								</p>
								<a
									href="/contact"
									className="inline-flex items-center gap-2 text-accent hover:text-white transition-colors duration-300"
								>
									Start a Conversation
									<svg
										className="w-4 h-4"
										fill="none"
										stroke="currentColor"
										viewBox="0 0 24 24"
									>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth={2}
											d="M17 8l4 4m0 0l-4 4m4-4H3"
										/>
									</svg>
								</a>
							</motion.div>
						</div>
					</motion.div>
				</div>
			</section>
		</main>
	);
}
