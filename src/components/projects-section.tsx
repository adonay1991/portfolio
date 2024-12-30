"use client";

import { motion } from "framer-motion";

const fadeInUp = {
	initial: { opacity: 0, y: 20 },
	animate: { opacity: 1, y: 0 },
	transition: { duration: 0.6 },
};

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
						variants={fadeInUp}
						className="text-center max-w-3xl mx-auto"
					>
						<h2 className="text-4xl lg:text-5xl font-display font-light tracking-tight text-white mb-6">
							Recent Projects
						</h2>
						<p className="text-lg text-gray-400 font-light leading-relaxed">
							A selection of recent AI and software engineering projects that
							showcase my expertise in building scalable, intelligent systems.
						</p>
					</motion.div>

					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
						{[
							{
								title: "AI Architecture Consulting",
								description:
									"Led technical evaluation and implementation of LLM orchestration framework for enterprise-scale financial research platform. Improved data processing and analysis capabilities through innovative AI integration.",
								tags: ["LangChain", "LlamaIndex", "Vector Databases", "MLOps"],
								date: "2024-01",
							},
							{
								title: "AI Research & Development",
								description:
									"Conducted comprehensive analysis and simulation in CAD/CAE systems, focusing on generative design. Developed insights for AI-enhanced engineering applications.",
								tags: ["CAD/CAE", "Generative Design", "Technical Analysis"],
								date: "2023-09",
							},
							{
								title: "ETL Solutions Architecture",
								description:
									"Designed and implemented unstructured data processing pipelines for enterprise-scale document analysis. Developed scalable data transformation systems for financial documents.",
								tags: ["ETL", "NLP", "Document Processing", "Python"],
								date: "2023-06",
							},
							{
								title: "Multi-Agent System Design",
								description:
									"Architected autonomous agent systems for workflow automation and decision-making. Integrated advanced LLM capabilities with custom model development.",
								tags: ["Autonomous Agents", "LLMs", "System Architecture"],
								date: "2023-03",
							},
							{
								title: "MLOps Infrastructure",
								description:
									"Established MLOps practices and deployment pipelines, implementing CI/CD workflows and monitoring systems for AI models in production.",
								tags: ["MLOps", "CI/CD", "Monitoring", "Cloud Infrastructure"],
								date: "2023-01",
							},
							{
								title: "Enterprise AI Platform",
								description:
									"Led the development of a data operations and AI services platform, focusing on scalability, security, and integration with existing enterprise systems.",
								tags: ["Enterprise AI", "Platform Architecture", "Integration"],
								date: "2022-11",
							},
						].map((project, index) => (
							<motion.div
								key={project.title}
								variants={fadeInUp}
								initial={{ opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{
									duration: 0.6,
									delay: index * 0.2,
									ease: [0.16, 1, 0.3, 1],
								}}
								className="glass p-8 rounded-2xl hover:border-accent transition-all duration-300 flex flex-col group relative overflow-hidden"
								whileHover={{
									scale: 1.02,
									transition: {
										duration: 0.3,
										ease: [0.43, 0.13, 0.23, 0.96],
									},
								}}
							>
								{/* Animated gradient background */}
								<motion.div
									className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent"
									initial={{ opacity: 0 }}
									whileHover={{ opacity: 1 }}
									transition={{ duration: 0.5 }}
								/>

								{/* Shine effect */}
								<motion.div
									className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"
									initial={{ x: "-100%" }}
									whileHover={{ x: "100%" }}
									transition={{
										duration: 1,
										ease: "easeInOut",
									}}
								/>

								{/* Content */}
								<div className="relative z-10 flex flex-col flex-grow">
									<div className="flex-grow">
										<motion.h3
											initial={{ opacity: 0, y: 10 }}
											whileInView={{ opacity: 1, y: 0 }}
											viewport={{ once: true }}
											transition={{
												duration: 0.5,
												delay: index * 0.2 + 0.3,
												ease: [0.16, 1, 0.3, 1],
											}}
											className="text-2xl font-display font-light text-white mb-4 group-hover:text-accent transition-colors duration-300"
										>
											{project.title}
										</motion.h3>
										<motion.p
											initial={{ opacity: 0, y: 10 }}
											whileInView={{ opacity: 1, y: 0 }}
											viewport={{ once: true }}
											transition={{
												duration: 0.5,
												delay: index * 0.2 + 0.4,
												ease: [0.16, 1, 0.3, 1],
											}}
											className="text-gray-400 font-light mb-6 group-hover:text-gray-300 transition-colors duration-300"
										>
											{project.description}
										</motion.p>
									</div>
									<motion.div
										initial={{ opacity: 0, y: 10 }}
										whileInView={{ opacity: 1, y: 0 }}
										viewport={{ once: true }}
										transition={{
											duration: 0.5,
											delay: index * 0.2 + 0.5,
											ease: [0.16, 1, 0.3, 1],
										}}
									>
										<div className="flex flex-wrap gap-1.5 mb-4">
											{project.tags.map((tag, tagIndex) => (
												<motion.span
													key={tag}
													initial={{ opacity: 0, scale: 0.8 }}
													whileInView={{ opacity: 1, scale: 1 }}
													viewport={{ once: true }}
													transition={{
														duration: 0.3,
														delay: index * 0.2 + 0.6 + tagIndex * 0.1,
														ease: [0.16, 1, 0.3, 1],
													}}
													className="text-xs font-medium text-accent/90 font-mono px-2.5 py-1 rounded-full bg-accent/10 border border-accent/20 hover:bg-accent/15 hover:border-accent/30 transition-all duration-300 whitespace-nowrap"
												>
													{tag}
												</motion.span>
											))}
										</div>
										<motion.time
											initial={{ opacity: 0 }}
											whileInView={{ opacity: 1 }}
											viewport={{ once: true }}
											transition={{
												duration: 0.5,
												delay: index * 0.2 + 0.7,
												ease: [0.16, 1, 0.3, 1],
											}}
											className="text-sm text-gray-500 font-mono"
										>
											{project.date}
										</motion.time>
									</motion.div>
								</div>

								{/* Decorative corner accent */}
								<div className="absolute top-0 right-0 w-16 h-16 transform translate-x-8 -translate-y-8">
									<motion.div
										className="absolute inset-0 bg-accent/10 rotate-45"
										initial={{ scale: 0 }}
										whileHover={{ scale: 1 }}
										transition={{
											duration: 0.5,
											ease: [0.16, 1, 0.3, 1],
										}}
									/>
								</div>
							</motion.div>
						))}
					</div>
				</motion.div>
			</div>
		</section>
	);
}
