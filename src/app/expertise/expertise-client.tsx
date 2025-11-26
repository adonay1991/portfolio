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
		<main className="min-h-screen relative overflow-hidden bg-transparent">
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
								Technical{" "}
								<span className="text-accent relative">
									Expertise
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
								I specialize in frontend technologies and architecture, not just writing code. 
								My experience includes rebuilding systems under pressure, optimizing costs, and ensuring 
								high performance in production environments. I believe that robust architecture and 
								efficient solutions are key to business success.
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
										Real-World <span className="text-accent">Experience</span>
									</h2>
									<p className="text-gray-400 max-w-3xl mx-auto">
										I've led frontend development for diverse projects, from startups to enterprise platforms.
										These aren't just websites—they're scalable applications built to handle 
										real user needs, complex data, and high performance requirements.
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
										<h3 className="text-xl text-white mb-3 group-hover:text-accent transition-colors duration-300">Fintech Dashboard Optimization</h3>
										<p className="text-gray-400 mb-4">
											Redesigned a legacy financial dashboard to improve performance and user experience.
											Implemented virtualization for large datasets and optimized re-renders.
										</p>
										<ul className="space-y-2 mb-4">
											<li className="flex items-start text-sm">
												<div className="text-accent mt-1 mr-2">→</div>
												<span className="text-gray-300">Reduced initial load time by 60%</span>
											</li>
											<li className="flex items-start text-sm">
												<div className="text-accent mt-1 mr-2">→</div>
												<span className="text-gray-300">Improved interaction responsiveness metrics (INP) significantly</span>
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
										<h3 className="text-xl text-white mb-3 group-hover:text-accent transition-colors duration-300">Scalable Component Library</h3>
										<p className="text-gray-400 mb-4">
											Built a comprehensive component library for a multi-product platform, ensuring consistency
											and accessibility across all applications.
										</p>
										<ul className="space-y-2 mb-4">
											<li className="flex items-start text-sm">
												<div className="text-accent mt-1 mr-2">→</div>
												<span className="text-gray-300">Standardized UI across 5+ different products</span>
											</li>
											<li className="flex items-start text-sm">
												<div className="text-accent mt-1 mr-2">→</div>
												<span className="text-gray-300">Reduced development time for new features by ~40%</span>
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
										These patterns focus on scalability, maintainability, and developer experience.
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
										My engineering philosophy comes from practical experience. 
										I focus on these core principles to build software that lasts:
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
										<h3 className="text-lg text-white mb-2">Component-Driven Development</h3>
										<p className="text-gray-400 text-sm">
											I build UIs as a composition of small, isolated, and reusable components. 
											This ensures maintainability, testability, and consistency across the application.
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
										<h3 className="text-lg text-white mb-2">Performance First</h3>
										<p className="text-gray-400 text-sm">
											Performance isn't an afterthought. I optimize for Core Web Vitals, 
											manage bundle sizes, and ensure smooth interactions from the start.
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
										<h3 className="text-lg text-white mb-2">Accessibility (a11y)</h3>
										<p className="text-gray-400 text-sm">
											I believe the web should be accessible to everyone. I follow WAI-ARIA standards 
											to ensure applications are usable by people with diverse abilities.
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
									Looking for a Frontend Leader?
								</h2>
								<p className="text-gray-400 mb-8">
									Let's discuss how I can help you build scalable, high-performance web applications 
									and lead your engineering team to success.
								</p>
								<a
									href="/projects"
									className="inline-flex items-center gap-2 text-accent hover:text-white transition-colors duration-300"
								>
									View My Work
									<svg
										className="w-4 h-4"
										fill="none"
										stroke="currentColor"
										strokeWidth="2"
										viewBox="0 0 24 24"
										aria-hidden="true"
									>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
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