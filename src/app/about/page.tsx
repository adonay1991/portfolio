"use client";

import { motion } from "framer-motion";

export default function AboutPage() {
	return (
		<main className="bg-[#0A0A0A] min-h-screen">
			<section className="py-24">
				<div className="container">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6 }}
						className="max-w-4xl mx-auto"
					>
						{/* Header */}
						<div className="mb-16">
							<motion.h1
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.6, delay: 0.2 }}
								className="text-5xl lg:text-6xl font-display font-light tracking-tight text-white mb-6"
							>
								About Me
							</motion.h1>
							<motion.div
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.6, delay: 0.3 }}
								className="flex items-center gap-4 text-gray-400"
							>
								<span className="text-lg">
									Delivering enterprise-grade AI solutions with measurable
									impact
								</span>
							</motion.div>
						</div>

						{/* Main Content */}
						<div className="space-y-12 text-gray-400 font-light">
							<motion.div
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.6, delay: 0.4 }}
								className="glass p-8 rounded-2xl"
							>
								<h2 className="text-2xl font-display font-light text-white mb-4">
									Professional Journey
								</h2>
								<p className="text-lg leading-relaxed mb-6">
									I'm Petru Arakiss, an AI Architect and Senior Software
									Engineer with over 18 years of experience spanning full-stack
									development, distributed systems, and advanced AI platforms.
									My journey in AI began in 2015 with TensorFlow, where I
									explored traditional machine learning models, laying the
									foundation for my current focus on intelligent multi-agent
									systems and retrieval-augmented generation (RAG)
									architectures.
								</p>
								<p className="text-lg leading-relaxed">
									This early experience shaped my ability to bridge traditional
									engineering practices with cutting-edge AI solutions, enabling
									me to create systems that are both innovative and
									production-ready.
								</p>
							</motion.div>

							<motion.div
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.6, delay: 0.5 }}
								className="glass p-8 rounded-2xl"
							>
								<h2 className="text-2xl font-display font-light text-white mb-4">
									Technical Expertise
								</h2>
								<p className="text-lg leading-relaxed mb-6">
									I specialize in designing scalable, agentic architectures
									where autonomous agents collaborate to process complex
									workflows, analyze security events, and make intelligent
									decisions. My work centers on building cognitive systems that
									combine RAG pipelines, semantic analysis, and advanced log
									processing with multi-agent protocols.
								</p>
								<p className="text-lg leading-relaxed">
									These solutions integrate diverse knowledge sources, enabling
									AI systems to reason, plan, and act in enterprise
									environments. I focus on creating secure and efficient agent
									communication protocols while ensuring scalability and high
									performance.
								</p>
							</motion.div>

							<motion.div
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.6, delay: 0.6 }}
								className="glass p-8 rounded-2xl"
							>
								<h2 className="text-2xl font-display font-light text-white mb-4">
									Implementation Impact
								</h2>
								<ul className="space-y-4">
									<li className="flex items-start gap-3">
										<svg
											className="w-5 h-5 text-accent mt-1 flex-shrink-0"
											fill="none"
											stroke="currentColor"
											viewBox="0 0 24 24"
											aria-label="Success story"
										>
											<title>Success metric</title>
											<path
												strokeLinecap="round"
												strokeLinejoin="round"
												strokeWidth={2}
												d="M9 12l2 2 4-4"
											/>
										</svg>
										<span>
											Developed enterprise RAG systems processing 1M+ documents
											with 92% accuracy, transforming hour-long queries into
											second-long responses.
										</span>
									</li>
									<li className="flex items-start gap-3">
										<svg
											className="w-5 h-5 text-accent mt-1 flex-shrink-0"
											fill="none"
											stroke="currentColor"
											viewBox="0 0 24 24"
											aria-label="Success story"
										>
											<title>Success metric</title>
											<path
												strokeLinecap="round"
												strokeLinejoin="round"
												strokeWidth={2}
												d="M9 12l2 2 4-4"
											/>
										</svg>
										<span>
											Implemented autonomous agent systems reducing workflow
											processing time by 60% while maintaining 95% accuracy in
											complex decision-making scenarios.
										</span>
									</li>
									<li className="flex items-start gap-3">
										<svg
											className="w-5 h-5 text-accent mt-1 flex-shrink-0"
											fill="none"
											stroke="currentColor"
											viewBox="0 0 24 24"
											aria-label="Success story"
										>
											<title>Success metric</title>
											<path
												strokeLinecap="round"
												strokeLinejoin="round"
												strokeWidth={2}
												d="M9 12l2 2 4-4"
											/>
										</svg>
										<span>
											Optimized LLM implementations reducing operational costs
											by 40% through efficient prompt engineering and
											architecture optimization.
										</span>
									</li>
								</ul>
							</motion.div>

							<motion.div
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.6, delay: 0.7 }}
								className="glass p-8 rounded-2xl"
							>
								<h2 className="text-2xl font-display font-light text-white mb-4">
									Vision & Approach
								</h2>
								<p className="text-lg leading-relaxed">
									I'm passionate about advancing agentic architectures, where
									RAG meets multi-agent reasoning. My methodology combines deep
									technical expertise with practical business sense, ensuring
									every solution delivers measurable impact. Whether you're
									starting your AI journey or scaling existing systems, I
									provide clear documentation, proven implementation patterns,
									and sustainable architectural decisions.
								</p>
							</motion.div>
						</div>
					</motion.div>
				</div>
			</section>
		</main>
	);
}
