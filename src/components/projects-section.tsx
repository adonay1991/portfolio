"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const projects = [
	{
		title: "Enterprise LLM Platform",
		description:
			"Designed and implemented a production-ready LLM orchestration system for financial document analysis, with async processing and comprehensive monitoring.",
		impact: "65% reduction in processing costs",
		tags: ["LLMs", "RAG", "Async Processing", "MLOps"],
		date: "2024-01",
	},
	{
		title: "Knowledge Management System",
		description:
			"Built a scalable RAG-based knowledge retrieval system with async-first architecture, enabling efficient information access across multiple departments.",
		impact: "40% improvement in response accuracy",
		tags: ["Vector DBs", "RAG", "Enterprise Search"],
		date: "2023-12",
	},
	{
		title: "AI Training Pipeline",
		description:
			"Developed an automated data processing and model training pipeline with comprehensive documentation and async workflows for efficient collaboration.",
		impact: "75% reduction in training time",
		tags: ["MLOps", "Training", "Documentation"],
		date: "2023-11",
	},
];

export default function ProjectsSection() {
	return (
		<section id="projects" className="py-24 bg-[#0A0A0A]">
			<div className="container">
				<motion.div
					initial="initial"
					whileInView="animate"
					viewport={{ once: true, margin: "-50px" }}
					className="space-y-16"
				>
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.6 }}
						className="text-center max-w-3xl mx-auto"
					>
						<h2 className="text-4xl lg:text-5xl font-display font-light tracking-tight text-white mb-6">
							Featured <span className="text-accent">Projects</span>
						</h2>
						<p className="text-lg text-gray-400 font-light leading-relaxed mb-8">
							A selection of recent enterprise AI projects showcasing my
							expertise in building scalable, production-ready systems that
							deliver measurable business impact.
						</p>
						<div className="flex items-center justify-center gap-2 text-accent hover:text-white transition-colors duration-300 mb-16">
							<Link
								href="/projects"
								className="group inline-flex items-center gap-2"
							>
								View all projects
								<svg
									className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300"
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
							</Link>
						</div>
					</motion.div>

					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
						{projects.map((project, index) => (
							<motion.div
								key={project.title}
								initial={{ opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{
									duration: 0.6,
									delay: index * 0.2,
									ease: [0.16, 1, 0.3, 1],
								}}
								className="glass p-8 rounded-2xl border border-transparent hover:border-accent/30 transition-all duration-300 flex flex-col group relative overflow-hidden"
								whileHover={{
									scale: 1.02,
									transition: {
										duration: 0.3,
										ease: [0.43, 0.13, 0.23, 0.96],
									},
								}}
							>
								{/* Animated gradient background */}
								<motion.div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-accent/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-all duration-500" />

								{/* Subtle corner glow */}
								<div className="absolute -bottom-[1px] -right-[1px] w-16 h-16 bg-gradient-to-tl from-accent/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 rounded-br-2xl" />

								{/* Content */}
								<div className="relative z-10 flex flex-col flex-grow">
									<div className="flex-grow">
										<div className="flex items-center justify-between mb-4">
											<h3 className="text-2xl font-display font-light text-white group-hover:text-accent transition-colors duration-300">
												{project.title}
											</h3>
										</div>
										<p className="text-gray-400 font-light mb-4 group-hover:text-gray-300 transition-colors duration-300">
											{project.description}
										</p>
										<div className="mb-6">
											<div className="flex items-center gap-2 text-accent">
												<svg
													className="w-4 h-4"
													fill="none"
													viewBox="0 0 24 24"
													stroke="currentColor"
													aria-hidden="true"
												>
													<path
														strokeLinecap="round"
														strokeLinejoin="round"
														strokeWidth={2}
														d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
													/>
												</svg>
												<span className="font-medium">{project.impact}</span>
											</div>
										</div>
									</div>
									<div>
										<div className="flex flex-wrap gap-1.5 mb-4">
											{project.tags.map((tag) => (
												<span
													key={tag}
													className="text-xs font-medium text-accent/90 font-mono px-2.5 py-1 rounded-full bg-accent/10 border border-accent/20 hover:bg-accent/15 hover:border-accent/30 transition-all duration-300 whitespace-nowrap group-hover:translate-y-[-2px] group-hover:shadow-[0_4px_12px_rgba(0,255,163,0.1)]"
												>
													{tag}
												</span>
											))}
										</div>
										<time className="text-sm text-gray-500 font-mono">
											{project.date}
										</time>
									</div>
								</div>
							</motion.div>
						))}
					</div>
				</motion.div>
			</div>
		</section>
	);
}
