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
						].map((project) => (
							<motion.div
								key={project.title}
								variants={fadeInUp}
								className="glass p-8 rounded-2xl hover:border-accent transition-all duration-300 flex flex-col"
							>
								<div className="flex-grow">
									<h3 className="text-2xl font-display font-light text-white mb-4">
										{project.title}
									</h3>
									<p className="text-gray-400 font-light mb-6">
										{project.description}
									</p>
								</div>
								<div>
									<div className="flex flex-wrap gap-1.5 mb-4">
										{project.tags.map((tag) => (
											<span
												key={tag}
												className="text-xs font-medium text-accent/90 font-mono px-2.5 py-1 rounded-full bg-accent/10 border border-accent/20 hover:bg-accent/15 hover:border-accent/30 transition-all duration-300 whitespace-nowrap"
											>
												{tag}
											</span>
										))}
									</div>
									<time className="text-sm text-gray-500">{project.date}</time>
								</div>
							</motion.div>
						))}
					</div>
				</motion.div>
			</div>
		</section>
	);
}
