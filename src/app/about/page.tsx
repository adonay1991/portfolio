"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import DynamicBackground from "@/components/ui/dynamic-background";
import { useConsoleArt } from "@/hooks/useConsoleArt";

export default function AboutPage() {
	const { scrollY } = useScroll();
	const backgroundY = useTransform(scrollY, [0, 1000], [0, 200]);
	useConsoleArt("about");

	return (
		<main className="bg-[#0A0A0A] min-h-screen relative overflow-hidden">
			{/* Dynamic Background */}
			<DynamicBackground className="opacity-30" />

			<section className="py-24 relative">
				<div className="container">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6 }}
						className="max-w-4xl mx-auto"
					>
						{/* Enhanced Header */}
						<div className="mb-16 relative">
							<motion.div
								className="absolute -left-4 top-0 w-1 h-16 bg-accent/30"
								initial={{ scaleY: 0 }}
								animate={{ scaleY: 1 }}
								transition={{ duration: 0.8, delay: 0.2 }}
							/>
							<motion.h1
								initial={{ opacity: 0, x: -20 }}
								animate={{ opacity: 1, x: 0 }}
								transition={{ duration: 0.6, delay: 0.2 }}
								className="text-5xl lg:text-6xl font-display font-light tracking-tight text-white mb-6"
							>
								About{" "}
								<span className="text-accent relative">
									Me
									<motion.span
										className="absolute -bottom-2 left-0 w-full h-[1px] bg-accent"
										initial={{ scaleX: 0 }}
										animate={{ scaleX: 1 }}
										transition={{ duration: 0.8, delay: 0.6 }}
									/>
								</span>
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

						{/* Enhanced Content Sections */}
						<div className="space-y-12 text-gray-400 font-light">
							{/* Professional Journey */}
							<motion.div
								initial={{ opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 0.6, delay: 0.4 }}
								className="glass p-8 rounded-2xl border border-transparent hover:border-accent/30 transition-all duration-300 relative group"
							>
								{/* Accent line animation */}
								<motion.div
									className="absolute -left-2 top-0 w-1 h-full bg-accent/30 rounded-full"
									initial={{ scaleY: 0 }}
									whileInView={{ scaleY: 1 }}
									viewport={{ once: true }}
									transition={{ duration: 0.8, delay: 0.6 }}
								/>

								{/* Background gradient animation */}
								<div className="absolute inset-0 bg-gradient-to-r from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />

								<div className="relative">
									<h2 className="text-2xl font-display font-light text-white mb-4 group-hover:text-accent transition-colors duration-300">
										Professional Journey
									</h2>
									<p className="text-lg leading-relaxed mb-6">
										I'm Petru Arakiss, an AI Architect and Senior Software
										Engineer with over 18 years of experience spanning
										full-stack development, distributed systems, and advanced AI
										platforms. My journey in AI began in 2015 with TensorFlow,
										where I explored traditional machine learning models, laying
										the foundation for my current focus on intelligent
										multi-agent systems and retrieval-augmented generation (RAG)
										architectures.
									</p>
									<p className="text-lg leading-relaxed">
										This early experience shaped my ability to bridge
										traditional engineering practices with cutting-edge AI
										solutions, enabling me to create systems that are both
										innovative and production-ready.
									</p>
								</div>
							</motion.div>

							{/* Technical Expertise */}
							<motion.div
								initial={{ opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 0.6, delay: 0.5 }}
								className="glass p-8 rounded-2xl border border-transparent hover:border-accent/30 transition-all duration-300 relative group"
							>
								{/* Accent line animation */}
								<motion.div
									className="absolute -left-2 top-0 w-1 h-full bg-accent/30 rounded-full"
									initial={{ scaleY: 0 }}
									whileInView={{ scaleY: 1 }}
									viewport={{ once: true }}
									transition={{ duration: 0.8, delay: 0.7 }}
								/>

								{/* Background gradient animation */}
								<div className="absolute inset-0 bg-gradient-to-r from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />

								<div className="relative">
									<h2 className="text-2xl font-display font-light text-white mb-4 group-hover:text-accent transition-colors duration-300">
										Technical Expertise
									</h2>
									<p className="text-lg leading-relaxed mb-6">
										I specialize in designing scalable, agentic architectures
										where autonomous agents collaborate to process complex
										workflows, analyze security events, and make intelligent
										decisions. My work centers on building cognitive systems
										that combine RAG pipelines, semantic analysis, and advanced
										log processing with multi-agent protocols.
									</p>
									<p className="text-lg leading-relaxed">
										These solutions integrate diverse knowledge sources,
										enabling AI systems to reason, plan, and act in enterprise
										environments. I focus on creating secure and efficient agent
										communication protocols while ensuring scalability and high
										performance.
									</p>
								</div>
							</motion.div>

							{/* Implementation Impact */}
							<motion.div
								initial={{ opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 0.6, delay: 0.6 }}
								className="glass p-8 rounded-2xl border border-transparent hover:border-accent/30 transition-all duration-300 relative group"
							>
								{/* Accent line animation */}
								<motion.div
									className="absolute -left-2 top-0 w-1 h-full bg-accent/30 rounded-full"
									initial={{ scaleY: 0 }}
									whileInView={{ scaleY: 1 }}
									viewport={{ once: true }}
									transition={{ duration: 0.8, delay: 0.8 }}
								/>

								{/* Background gradient animation */}
								<div className="absolute inset-0 bg-gradient-to-r from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />

								<div className="relative">
									<h2 className="text-2xl font-display font-light text-white mb-4 group-hover:text-accent transition-colors duration-300">
										Implementation Impact
									</h2>
									<ul className="space-y-6">
										<motion.li
											initial={{ opacity: 0, x: -20 }}
											whileInView={{ opacity: 1, x: 0 }}
											viewport={{ once: true }}
											transition={{ duration: 0.4, delay: 0.9 }}
											className="flex items-start gap-3 group/item"
										>
											<div className="relative flex h-6 w-6 flex-shrink-0 items-center justify-center">
												<div className="absolute h-full w-full rounded-full bg-accent/10 group-hover/item:bg-accent/20 transition-colors duration-300" />
												<svg
													className="relative w-4 h-4 text-accent"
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
											</div>
											<span className="text-lg group-hover/item:text-white transition-colors duration-300">
												Developed enterprise RAG systems processing 1M+
												documents with 92% accuracy, transforming hour-long
												queries into second-long responses.
											</span>
										</motion.li>
										<motion.li
											initial={{ opacity: 0, x: -20 }}
											whileInView={{ opacity: 1, x: 0 }}
											viewport={{ once: true }}
											transition={{ duration: 0.4, delay: 1.0 }}
											className="flex items-start gap-3 group/item"
										>
											<div className="relative flex h-6 w-6 flex-shrink-0 items-center justify-center">
												<div className="absolute h-full w-full rounded-full bg-accent/10 group-hover/item:bg-accent/20 transition-colors duration-300" />
												<svg
													className="relative w-4 h-4 text-accent"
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
											</div>
											<span className="text-lg group-hover/item:text-white transition-colors duration-300">
												Implemented autonomous agent systems reducing workflow
												processing time by 60% while maintaining 95% accuracy in
												complex decision-making scenarios.
											</span>
										</motion.li>
										<motion.li
											initial={{ opacity: 0, x: -20 }}
											whileInView={{ opacity: 1, x: 0 }}
											viewport={{ once: true }}
											transition={{ duration: 0.4, delay: 1.1 }}
											className="flex items-start gap-3 group/item"
										>
											<div className="relative flex h-6 w-6 flex-shrink-0 items-center justify-center">
												<div className="absolute h-full w-full rounded-full bg-accent/10 group-hover/item:bg-accent/20 transition-colors duration-300" />
												<svg
													className="relative w-4 h-4 text-accent"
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
											</div>
											<span className="text-lg group-hover/item:text-white transition-colors duration-300">
												Optimized LLM implementations reducing operational costs
												by 40% through efficient prompt engineering and
												architecture optimization.
											</span>
										</motion.li>
									</ul>
								</div>
							</motion.div>

							{/* Vision & Approach */}
							<motion.div
								initial={{ opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 0.6, delay: 0.7 }}
								className="glass p-8 rounded-2xl border border-transparent hover:border-accent/30 transition-all duration-300 relative group"
							>
								{/* Accent line animation */}
								<motion.div
									className="absolute -left-2 top-0 w-1 h-full bg-accent/30 rounded-full"
									initial={{ scaleY: 0 }}
									whileInView={{ scaleY: 1 }}
									viewport={{ once: true }}
									transition={{ duration: 0.8, delay: 0.9 }}
								/>

								{/* Background gradient animation */}
								<div className="absolute inset-0 bg-gradient-to-r from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />

								<div className="relative">
									<h2 className="text-2xl font-display font-light text-white mb-4 group-hover:text-accent transition-colors duration-300">
										Vision & Approach
									</h2>
									<p className="text-lg leading-relaxed">
										I'm passionate about advancing agentic architectures, where
										RAG meets multi-agent reasoning. My methodology combines
										deep technical expertise with practical business sense,
										ensuring every solution delivers measurable impact. Whether
										you're starting your AI journey or scaling existing systems,
										I provide clear documentation, proven implementation
										patterns, and sustainable architectural decisions.
									</p>
								</div>
							</motion.div>

							{/* Call to Action */}
							<motion.div
								initial={{ opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 0.6, delay: 0.8 }}
								className="glass p-8 rounded-2xl text-center mt-16 border border-transparent hover:border-accent/30 transition-all duration-300 relative group"
							>
								<h2 className="text-2xl font-display font-light text-white mb-4 group-hover:text-accent transition-colors duration-300">
									Ready to Collaborate?
								</h2>
								<p className="text-lg text-gray-400 mb-8">
									Let's discuss how we can leverage AI to transform your
									enterprise systems and create measurable impact.
								</p>
								<a
									href="/contact"
									className="inline-flex items-center gap-2 text-accent hover:text-white transition-colors duration-300 group-hover:gap-3"
								>
									Start a Conversation
									<svg
										className="w-4 h-4"
										fill="none"
										stroke="currentColor"
										viewBox="0 0 24 24"
										aria-hidden="true"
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
