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
								<a
									href="mailto:petruarakiss@gmail.com"
									className="hover:text-accent transition-colors duration-300"
								>
									petruarakiss@gmail.com
								</a>
								<span>•</span>
								<a
									href="https://petruarakiss.com"
									target="_blank"
									rel="noopener noreferrer"
									className="hover:text-accent transition-colors duration-300"
								>
									petruarakiss.com
								</a>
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
									I'm an AI Architect and Senior Software Engineer with 18+
									years of experience in full-stack development, distributed
									systems, and advanced AI platforms. My journey in AI began in
									2015 with TensorFlow, evolving from traditional machine
									learning frameworks to advanced large language models (LLMs).
								</p>
								<p className="text-lg leading-relaxed">
									I specialize in designing enterprise-grade AI architectures
									that integrate LLMs, retrieval-augmented generation (RAG)
									systems, and autonomous agents. My focus is on building
									secure, scalable, and cost-efficient solutions tailored to
									enterprise needs, emphasizing high availability and
									performance optimization.
								</p>
							</motion.div>

							<motion.div
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.6, delay: 0.5 }}
								className="glass p-8 rounded-2xl"
							>
								<h2 className="text-2xl font-display font-light text-white mb-4">
									Key Achievements
								</h2>
								<ul className="space-y-4">
									<li className="flex items-start gap-3">
										<svg
											className="w-5 h-5 text-accent mt-1 flex-shrink-0"
											fill="none"
											stroke="currentColor"
											viewBox="0 0 24 24"
										>
											<path
												strokeLinecap="round"
												strokeLinejoin="round"
												strokeWidth={2}
												d="M9 12l2 2 4-4"
											/>
										</svg>
										<span>
											Architected AI systems processing over 100k daily requests
											with 99.99% uptime
										</span>
									</li>
									<li className="flex items-start gap-3">
										<svg
											className="w-5 h-5 text-accent mt-1 flex-shrink-0"
											fill="none"
											stroke="currentColor"
											viewBox="0 0 24 24"
										>
											<path
												strokeLinecap="round"
												strokeLinejoin="round"
												strokeWidth={2}
												d="M9 12l2 2 4-4"
											/>
										</svg>
										<span>
											Reduced inference costs by 65% through optimized prompt
											engineering and caching strategies
										</span>
									</li>
									<li className="flex items-start gap-3">
										<svg
											className="w-5 h-5 text-accent mt-1 flex-shrink-0"
											fill="none"
											stroke="currentColor"
											viewBox="0 0 24 24"
										>
											<path
												strokeLinecap="round"
												strokeLinejoin="round"
												strokeWidth={2}
												d="M9 12l2 2 4-4"
											/>
										</svg>
										<span>
											Enhanced RAG accuracy by 40% using hybrid retrieval models
										</span>
									</li>
									<li className="flex items-start gap-3">
										<svg
											className="w-5 h-5 text-accent mt-1 flex-shrink-0"
											fill="none"
											stroke="currentColor"
											viewBox="0 0 24 24"
										>
											<path
												strokeLinecap="round"
												strokeLinejoin="round"
												strokeWidth={2}
												d="M9 12l2 2 4-4"
											/>
										</svg>
										<span>
											Implemented CI/CD pipelines, reducing deployment times by
											80%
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
									Enterprise Experience
								</h2>
								<p className="text-lg leading-relaxed mb-6">
									I've had the privilege of working with industry leaders across
									various sectors:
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
													<strong className="text-white">BBVA</strong> - AI
													Architecture & MLOps
												</span>
											</li>
											<li className="flex items-center gap-2">
												<span className="text-accent">•</span>
												<span>
													<strong className="text-white">Santander</strong> -
													System Integration
												</span>
											</li>
											<li className="flex items-center gap-2">
												<span className="text-accent">•</span>
												<span>
													<strong className="text-white">Bankinter</strong> -
													Digital Transformation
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
													- Enterprise AI
												</span>
											</li>
											<li className="flex items-center gap-2">
												<span className="text-accent">•</span>
												<span>
													<strong className="text-white">Decathlon</strong> -
													Data Analytics
												</span>
											</li>
											<li className="flex items-center gap-2">
												<span className="text-accent">•</span>
												<span>
													<strong className="text-white">Google</strong> -
													Technical Consulting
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
									Current Focus
								</h2>
								<p className="text-lg leading-relaxed">
									Currently leading the development of AI-powered enterprise
									platforms with a focus on RAG architectures, hybrid retrieval
									models, and multi-agent systems. Recent projects include
									implementing cognitive architectures that enhance
									decision-making in large-scale data workflows, ensuring
									security, scalability, and cost-efficiency standards.
								</p>
							</motion.div>
						</div>
					</motion.div>
				</div>
			</section>
		</main>
	);
}
