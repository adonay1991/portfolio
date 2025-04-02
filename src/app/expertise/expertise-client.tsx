"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import MetricCard from "@/components/ui/metric-card";
import CapabilityList from "@/components/ui/capability-list";
import { useConsoleArt } from "@/hooks/useConsoleArt";
import { useExpertiseContent } from "@/hooks/useSiteContent";
import ArchitectureShowcase from "@/components/architecture-showcase";

export function ExpertiseClient() {
	const { scrollY } = useScroll();
	const backgroundY = useTransform(scrollY, [0, 1000], [0, 200]);
	const { hero, areas } = useExpertiseContent();
	useConsoleArt("expertise");

	return (
		<main className="bg-[#0A0A0A] min-h-screen relative overflow-hidden">
			{/* Dynamic Background */}
			<motion.div
				className="absolute inset-0 opacity-30"
				style={{ y: backgroundY }}
			>
				<div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent" />
			</motion.div>

			<section className="py-24 relative">
				<div className="container">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6 }}
						className="max-w-5xl mx-auto"
					>
						{/* Header with enhanced animation */}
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
								AI{" "}
								<span className="text-accent relative">
									Architecture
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
								className="text-lg text-gray-400 max-w-3xl"
							>
								I architect AI systems built for the chaos of production, not the controlled environment of demos.
								Since 2015, I've evolved from basic ML models to complex multi-agent architectures, 
								accumulating battle scars and hard-won insights that shape how I design systems that actually solve 
								real business problems when everything else is falling apart.
							</motion.div>
						</div>

						{/* Enhanced Expertise Areas */}
						<div className="space-y-16">
							<div className="grid gap-8">
								{areas.map((area, index) => (
									<motion.div
										key={area.title}
										initial={{ opacity: 0, y: 20 }}
										whileInView={{ opacity: 1, y: 0 }}
										viewport={{ once: true }}
										transition={{
											duration: 0.6,
											delay: 0.4 + index * 0.1,
										}}
										whileHover={{ scale: 1.02 }}
										className="glass p-8 rounded-2xl border border-transparent hover:border-accent/30 transition-all duration-300 relative group"
									>
										{/* Accent line animation */}
										<motion.div
											className="absolute -left-2 top-0 w-1 h-full bg-accent/30 rounded-full"
											initial={{ scaleY: 0 }}
											whileInView={{ scaleY: 1 }}
											viewport={{ once: true }}
											transition={{ duration: 0.8, delay: 0.6 + index * 0.1 }}
										/>

										{/* Background gradient animation */}
										<div className="absolute inset-0 bg-gradient-to-r from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />

										<div className="relative">
											<h2 className="text-2xl font-display font-light text-white mb-4 group-hover:text-accent transition-colors duration-300">
												{area.title}
											</h2>
											<p className="text-gray-400 mb-6">{area.description}</p>

											<div className="grid md:grid-cols-2 gap-8">
												<div>
													<h3 className="text-lg text-white mb-3">
														Capabilities
													</h3>
													<CapabilityList
														capabilities={area.capabilities}
														baseDelay={0.8 + index * 0.1}
													/>
												</div>

												<div>
													<h3 className="text-lg text-white mb-3">
														Key Metrics
													</h3>
													<div className="grid gap-4">
														{area.metrics.map((metric, metricIndex) => (
															<MetricCard
																key={metric.label}
																label={metric.label}
																value={metric.value}
																description={metric.description}
																delay={0.8 + index * 0.1 + metricIndex * 0.1}
															/>
														))}
													</div>
												</div>
											</div>
										</div>
									</motion.div>
								))}
							</div>
							
							{/* Project Experience Section */}
							<div className="mt-20 mb-20">
								<div className="text-center mb-10">
									<h2 className="text-3xl lg:text-4xl font-display font-light tracking-tight text-white mb-4">
										Real-World <span className="text-accent">Projects</span>
									</h2>
									<p className="text-gray-400 max-w-3xl mx-auto">
										I've architected AI systems for organizations from startups to enterprise. 
										These aren't hypothetical designs—they're battle-tested architectures that 
										survived contact with messy data, unpredictable user behavior, and the 
										chaos of production environments.
									</p>
								</div>
								
								<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
									{/* Project 1 */}
									<motion.div 
										initial={{ opacity: 0, y: 20 }}
										whileInView={{ opacity: 1, y: 0 }}
										viewport={{ once: true }}
										transition={{ duration: 0.6 }}
										className="glass p-8 rounded-2xl border border-transparent hover:border-accent/30 transition-all duration-300 relative group"
									>
										<h3 className="text-xl text-white mb-3 group-hover:text-accent transition-colors duration-300">Financial Services RAG System</h3>
										<p className="text-gray-400 mb-4">
											After their previous system crashed during a customer demo (for the third time), 
											I redesigned their retrieval architecture from scratch, focusing on reliable 
											document chunking and robust error handling.
										</p>
										<ul className="space-y-2 mb-4">
											<li className="flex items-start text-sm">
												<div className="text-accent mt-1 mr-2">→</div>
												<span className="text-gray-300">Cut retrieval errors by 96.4% in high-load scenarios</span>
											</li>
											<li className="flex items-start text-sm">
												<div className="text-accent mt-1 mr-2">→</div>
												<span className="text-gray-300">Reduced system recovery time from 14 minutes to 34 seconds</span>
											</li>
											<li className="flex items-start text-sm">
												<div className="text-accent mt-1 mr-2">→</div>
												<span className="text-gray-300">Implemented hybrid vector-keyword search that survived database restarts</span>
											</li>
										</ul>
									</motion.div>
									
									{/* Project 2 */}
									<motion.div 
										initial={{ opacity: 0, y: 20 }}
										whileInView={{ opacity: 1, y: 0 }}
										viewport={{ once: true }}
										transition={{ duration: 0.6, delay: 0.1 }}
										className="glass p-8 rounded-2xl border border-transparent hover:border-accent/30 transition-all duration-300 relative group"
									>
										<h3 className="text-xl text-white mb-3 group-hover:text-accent transition-colors duration-300">Healthcare Multi-Agent System</h3>
										<p className="text-gray-400 mb-4">
											When their initial agent system kept hallucinating patient data (a serious compliance issue), 
											I designed a multi-agent architecture with strict fact-checking and knowledge grounding capabilities.
										</p>
										<ul className="space-y-2 mb-4">
											<li className="flex items-start text-sm">
												<div className="text-accent mt-1 mr-2">→</div>
												<span className="text-gray-300">Reduced hallucination rate from 17.8% to 0.6% while maintaining throughput</span>
											</li>
											<li className="flex items-start text-sm">
												<div className="text-accent mt-1 mr-2">→</div>
												<span className="text-gray-300">Built agent communication protocols that recovered from 98.3% of failures</span>
											</li>
											<li className="flex items-start text-sm">
												<div className="text-accent mt-1 mr-2">→</div>
												<span className="text-gray-300">Implemented context window optimization that reduced token usage by 43.7%</span>
											</li>
										</ul>
									</motion.div>
									
									{/* Project 3 */}
									<motion.div 
										initial={{ opacity: 0, y: 20 }}
										whileInView={{ opacity: 1, y: 0 }}
										viewport={{ once: true }}
										transition={{ duration: 0.6, delay: 0.2 }}
										className="glass p-8 rounded-2xl border border-transparent hover:border-accent/30 transition-all duration-300 relative group"
									>
										<h3 className="text-xl text-white mb-3 group-hover:text-accent transition-colors duration-300">Enterprise LLM Platform</h3>
										<p className="text-gray-400 mb-4">
											After receiving a shocking $367K bill from their cloud provider, a tech company 
											brought me in to redesign their LLM architecture with cost optimization as the 
											primary goal (without sacrificing performance).
										</p>
										<ul className="space-y-2 mb-4">
											<li className="flex items-start text-sm">
												<div className="text-accent mt-1 mr-2">→</div>
												<span className="text-gray-300">Designed intelligent request routing that cut costs by 71.2% in the first month</span>
											</li>
											<li className="flex items-start text-sm">
												<div className="text-accent mt-1 mr-2">→</div>
												<span className="text-gray-300">Built multi-tier caching system that maintained 94.3% response accuracy</span>
											</li>
											<li className="flex items-start text-sm">
												<div className="text-accent mt-1 mr-2">→</div>
												<span className="text-gray-300">Implemented automatic fallback between models based on realtime performance</span>
											</li>
										</ul>
									</motion.div>
									
									{/* Project 4 */}
									<motion.div 
										initial={{ opacity: 0, y: 20 }}
										whileInView={{ opacity: 1, y: 0 }}
										viewport={{ once: true }}
										transition={{ duration: 0.6, delay: 0.3 }}
										className="glass p-8 rounded-2xl border border-transparent hover:border-accent/30 transition-all duration-300 relative group"
									>
										<h3 className="text-xl text-white mb-3 group-hover:text-accent transition-colors duration-300">Retail Recommendation Engine</h3>
										<p className="text-gray-400 mb-4">
											When an e-commerce company's ML model kept recommending out-of-stock or 
											inappropriate items (causing customer complaints), I rebuilt their retrieval and 
											ranking architecture to handle real inventory constraints.
										</p>
										<ul className="space-y-2 mb-4">
											<li className="flex items-start text-sm">
												<div className="text-accent mt-1 mr-2">→</div>
												<span className="text-gray-300">Reduced out-of-stock recommendations from 23.1% to 0.3%</span>
											</li>
											<li className="flex items-start text-sm">
												<div className="text-accent mt-1 mr-2">→</div>
												<span className="text-gray-300">Implemented context-aware filtering that increased conversion by 17.8%</span>
											</li>
											<li className="flex items-start text-sm">
												<div className="text-accent mt-1 mr-2">→</div>
												<span className="text-gray-300">Built real-time inventory sync that handled 12,450 updates per minute</span>
											</li>
										</ul>
									</motion.div>
								</div>
							</div>

							{/* Advanced Architecture Showcase Section */}
							<div className="mt-20 mb-20">
								<div className="text-center mb-10">
									<h2 className="text-3xl lg:text-4xl font-display font-light tracking-tight text-white mb-4">
										Technical <span className="text-accent">Architecture Patterns</span>
									</h2>
									<p className="text-gray-400 max-w-3xl mx-auto">
										Architectures I've implemented and validated in real-world environments.
										These patterns evolved through repeated failures and learnings in 
										sectors like finance, healthcare, and technology, where reliability and scalability 
										aren't just buzzwords but business requirements.
									</p>
								</div>
								
								<ArchitectureShowcase />
							</div>
							
							{/* Technical Approach Section */}
							<div className="mt-20 mb-20">
								<div className="text-center mb-10">
									<h2 className="text-3xl lg:text-4xl font-display font-light tracking-tight text-white mb-4">
										Technical <span className="text-accent">Approach</span>
									</h2>
									<p className="text-gray-400 max-w-3xl mx-auto">
										My engineering philosophy comes from hard-earned lessons in production. 
										I've learned that theoretical elegance often crumbles under real-world 
										conditions, which is why I focus on these core principles:
									</p>
								</div>
								
								<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
									{/* Principle 1 */}
									<motion.div 
										initial={{ opacity: 0, y: 20 }}
										whileInView={{ opacity: 1, y: 0 }}
										viewport={{ once: true }}
										transition={{ duration: 0.6 }}
										className="glass p-6 rounded-2xl border border-transparent hover:border-accent/30 transition-all duration-300 relative h-full"
									>
										<div className="text-accent text-2xl mb-3">01</div>
										<h3 className="text-lg text-white mb-2">Failure-Oriented Design</h3>
										<p className="text-gray-400 text-sm">
											I assume everything will fail and design accordingly. This means 
											circuit breakers, retry mechanisms, graceful degradation, and thorough 
											monitoring from day one—not added after the first disaster.
										</p>
									</motion.div>
									
									{/* Principle 2 */}
									<motion.div 
										initial={{ opacity: 0, y: 20 }}
										whileInView={{ opacity: 1, y: 0 }}
										viewport={{ once: true }}
										transition={{ duration: 0.6, delay: 0.1 }}
										className="glass p-6 rounded-2xl border border-transparent hover:border-accent/30 transition-all duration-300 relative h-full"
									>
										<div className="text-accent text-2xl mb-3">02</div>
										<h3 className="text-lg text-white mb-2">Production-First Testing</h3>
										<p className="text-gray-400 text-sm">
											I test systems against realistic failure modes, not just ideal 
											conditions. This includes data drift simulation, API outages, 
											load spikes, and the unexpected behavior patterns that emerge 
											only in production environments.
										</p>
									</motion.div>
									
									{/* Principle 3 */}
									<motion.div 
										initial={{ opacity: 0, y: 20 }}
										whileInView={{ opacity: 1, y: 0 }}
										viewport={{ once: true }}
										transition={{ duration: 0.6, delay: 0.2 }}
										className="glass p-6 rounded-2xl border border-transparent hover:border-accent/30 transition-all duration-300 relative h-full"
									>
										<div className="text-accent text-2xl mb-3">03</div>
										<h3 className="text-lg text-white mb-2">Observability Obsession</h3>
										<p className="text-gray-400 text-sm">
											I instrument every critical path with detailed telemetry. When 
											something inevitably breaks at 2am, the difference between a 
											quick fix and a prolonged outage is often in the quality of your 
											observability systems.
										</p>
									</motion.div>
									
									{/* Principle 4 */}
									<motion.div 
										initial={{ opacity: 0, y: 20 }}
										whileInView={{ opacity: 1, y: 0 }}
										viewport={{ once: true }}
										transition={{ duration: 0.6, delay: 0.3 }}
										className="glass p-6 rounded-2xl border border-transparent hover:border-accent/30 transition-all duration-300 relative h-full"
									>
										<div className="text-accent text-2xl mb-3">04</div>
										<h3 className="text-lg text-white mb-2">Cost-Conscious Architecture</h3>
										<p className="text-gray-400 text-sm">
											I design with cost profiles in mind from the beginning. This means 
											strategic caching, right-sizing models for tasks, batching requests 
											when appropriate, and implementing fallback hierarchies that balance 
											performance and expense.
										</p>
									</motion.div>
									
									{/* Principle 5 */}
									<motion.div 
										initial={{ opacity: 0, y: 20 }}
										whileInView={{ opacity: 1, y: 0 }}
										viewport={{ once: true }}
										transition={{ duration: 0.6, delay: 0.4 }}
										className="glass p-6 rounded-2xl border border-transparent hover:border-accent/30 transition-all duration-300 relative h-full"
									>
										<div className="text-accent text-2xl mb-3">05</div>
										<h3 className="text-lg text-white mb-2">Data-Driven Iteration</h3>
										<p className="text-gray-400 text-sm">
											I build measurement into every system component. This allows 
											for continuous, incremental improvements based on actual 
											performance metrics rather than assumptions or theoretical 
											optimizations that might not matter in practice.
										</p>
									</motion.div>
									
									{/* Principle 6 */}
									<motion.div 
										initial={{ opacity: 0, y: 20 }}
										whileInView={{ opacity: 1, y: 0 }}
										viewport={{ once: true }}
										transition={{ duration: 0.6, delay: 0.5 }}
										className="glass p-6 rounded-2xl border border-transparent hover:border-accent/30 transition-all duration-300 relative h-full"
									>
										<div className="text-accent text-2xl mb-3">06</div>
										<h3 className="text-lg text-white mb-2">Security By Design</h3>
										<p className="text-gray-400 text-sm">
											I integrate security considerations from the beginning, especially 
											for AI systems that may handle sensitive data. This includes 
											prompt injection defenses, output filtering, proper data isolation, 
											and deployment patterns that maintain compliance requirements.
										</p>
									</motion.div>
								</div>
							</div>

							{/* Call to Action */}
							<motion.div
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.6, delay: 1.2 }}
								className="glass p-8 rounded-2xl text-center mt-16"
							>
								<h2 className="text-2xl font-display font-light text-white mb-4">
									Got an AI System That's More Hype Than Help?
								</h2>
								<p className="text-gray-400 mb-8">
									Let's discuss your specific implementation challenges—where the smooth demo path 
									hits the rocky terrain of production. I specialize in transforming impressive-but-failing 
									AI initiatives into dependable systems that actually deliver under pressure.
								</p>
								<a
									href="/projects"
									className="inline-flex items-center gap-2 text-accent hover:text-white transition-colors duration-300"
								>
									View Technical Project Portfolio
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