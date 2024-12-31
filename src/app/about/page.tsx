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
									AI Consulting Approach
								</h2>
								<p className="text-lg leading-relaxed mb-6">
									As an Enterprise AI Solutions Architect with 18+ years in the
									field, I specialize in helping organizations implement
									production-ready AI systems that deliver measurable ROI. My
									approach combines deep technical expertise with efficient
									async-first communication, enabling focused collaboration that
									respects everyone's time and delivers results.
								</p>
								<p className="text-lg leading-relaxed">
									What sets my consulting apart is the focus on practical,
									enterprise-grade AI solutions. Every project begins with clear
									documentation and structured async communication channels,
									ensuring that technical decisions are well-documented and
									progress is transparent. This approach has proven especially
									effective for international clients and teams who value clear,
									written communication over constant meetings.
								</p>
							</motion.div>

							<motion.div
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.6, delay: 0.5 }}
								className="glass p-8 rounded-2xl"
							>
								<h2 className="text-2xl font-display font-light text-white mb-4">
									AI Implementation Impact
								</h2>
								<p className="text-lg leading-relaxed mb-6">
									Here are some measurable outcomes from recent AI
									implementations:
								</p>
								<ul className="space-y-4">
									<li className="flex items-start gap-3">
										<svg
											className="w-5 h-5 text-accent mt-1 flex-shrink-0"
											fill="none"
											stroke="currentColor"
											viewBox="0 0 24 24"
											aria-label="Success story"
										>
											<title>Success story</title>
											<path
												strokeLinecap="round"
												strokeLinejoin="round"
												strokeWidth={2}
												d="M9 12l2 2 4-4"
											/>
										</svg>
										<span>
											Implemented a production LLM system processing 100k+ daily
											requests with 99.99% uptime, reducing operational costs by
											65% through efficient architecture and prompt
											optimization.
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
											<title>Success story</title>
											<path
												strokeLinecap="round"
												strokeLinejoin="round"
												strokeWidth={2}
												d="M9 12l2 2 4-4"
											/>
										</svg>
										<span>
											Developed an enterprise RAG system that improved answer
											accuracy by 40% while maintaining sub-second response
											times, enabling efficient knowledge retrieval across
											multiple departments.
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
											<title>Success story</title>
											<path
												strokeLinecap="round"
												strokeLinejoin="round"
												strokeWidth={2}
												d="M9 12l2 2 4-4"
											/>
										</svg>
										<span>
											Created a multi-modal AI pipeline that automated 80% of
											content moderation tasks while maintaining 95% accuracy,
											significantly reducing manual review time.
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
											<title>Success story</title>
											<path
												strokeLinecap="round"
												strokeLinejoin="round"
												strokeWidth={2}
												d="M9 12l2 2 4-4"
											/>
										</svg>
										<span>
											Designed an AI-powered recommendation system that
											increased user engagement by 35% while reducing
											infrastructure costs by 45% through efficient model
											serving.
										</span>
									</li>
								</ul>
							</motion.div>

							<motion.div
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.6, delay: 0.6 }}
								className="glass p-8 rounded-2xl"
							>
								<h2 className="text-2xl font-display font-light text-white mb-4">
									Enterprise AI Experience
								</h2>
								<p className="text-lg leading-relaxed mb-6">
									I've implemented enterprise AI solutions for industry leaders,
									focusing on production-ready systems that deliver measurable
									business impact:
								</p>
								<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
									<div>
										<h3 className="text-xl text-white mb-3">
											Financial Sector
										</h3>
										<ul className="space-y-2">
											<li className="flex items-center gap-2">
												<span className="text-accent">•</span>
												<span>
													<strong className="text-white">BBVA</strong> -
													Mission-Critical Systems
												</span>
											</li>
											<li className="flex items-center gap-2">
												<span className="text-accent">•</span>
												<span>
													<strong className="text-white">Santander</strong> -
													Enterprise Integration
												</span>
											</li>
											<li className="flex items-center gap-2">
												<span className="text-accent">•</span>
												<span>
													<strong className="text-white">Bankinter</strong> -
													Platform Modernization
												</span>
											</li>
										</ul>
									</div>
									<div>
										<h3 className="text-xl text-white mb-3">
											Retail & Services
										</h3>
										<ul className="space-y-2">
											<li className="flex items-center gap-2">
												<span className="text-accent">•</span>
												<span>
													<strong className="text-white">
														El Corte Inglés
													</strong>{" "}
													- Digital Platforms
												</span>
											</li>
											<li className="flex items-center gap-2">
												<span className="text-accent">•</span>
												<span>
													<strong className="text-white">Decathlon</strong> -
													Scalable Solutions
												</span>
											</li>
											<li className="flex items-center gap-2">
												<span className="text-accent">•</span>
												<span>
													<strong className="text-white">Google</strong> -
													Enterprise Consulting
												</span>
											</li>
										</ul>
									</div>
								</div>
							</motion.div>

							<motion.div
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.6, delay: 0.7 }}
								className="glass p-8 rounded-2xl"
							>
								<h2 className="text-2xl font-display font-light text-white mb-4">
									Looking Forward
								</h2>
								<p className="text-lg leading-relaxed">
									These days, I'm passionate about helping organizations
									navigate the complexities of modern enterprise systems. Every
									project is unique, but they all share a common thread: the
									need for thoughtful, future-proof solutions that drive real
									business value. Whether it's enhancing decision-making
									capabilities, streamlining workflows, or ensuring rock-solid
									reliability, I'm always excited to tackle new challenges.
								</p>
								<div className="mt-8">
									<a
										href="/contact"
										className="inline-flex items-center gap-2 text-accent hover:text-white transition-colors duration-300"
									>
										Have a challenge in mind? Let's talk about it
										<svg
											className="w-4 h-4"
											fill="none"
											stroke="currentColor"
											viewBox="0 0 24 24"
											aria-label="Arrow right"
										>
											<title>Arrow right</title>
											<path
												strokeLinecap="round"
												strokeLinejoin="round"
												strokeWidth={2}
												d="M17 8l4 4m0 0l-4 4m4-4H3"
											/>
										</svg>
									</a>
								</div>
							</motion.div>
						</div>
					</motion.div>
				</div>
			</section>
		</main>
	);
}
