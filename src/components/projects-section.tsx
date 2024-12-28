"use client";

import { motion } from "framer-motion";

const projects = [
	{
		title: "Enterprise Multi-Agent Platform",
		description:
			"Developed a scalable multi-agent system for automated data processing and security analysis, integrating advanced AI capabilities.",
		tags: ["Python", "LangChain", "AWS", "React"],
		highlights: [
			"Automated 80% of data processing tasks",
			"Reduced security incident response time by 70%",
			"Handles 2M+ daily transactions",
		],
	},
	{
		title: "Advanced RAG Architecture",
		description:
			"Built a sophisticated retrieval system combining vector search, knowledge graphs, and semantic analysis for enhanced information retrieval.",
		tags: ["LlamaIndex", "Neo4j", "FastAPI", "OpenAI"],
		highlights: [
			"95% retrieval accuracy",
			"Sub-second query response",
			"Hybrid search implementation",
		],
	},
	{
		title: "Event-Driven AI Platform",
		description:
			"Created an enterprise platform for real-time AI processing using event-driven architecture and distributed computing.",
		tags: ["Kafka", "Kubernetes", "TensorFlow", "Azure"],
		highlights: [
			"Real-time processing at scale",
			"99.99% system availability",
			"50% reduction in processing costs",
		],
	},
];

export default function ProjectsSection() {
	return (
		<section id="projects" className="py-24 bg-primary">
			<div className="w-full max-w-screen-xl mx-auto px-8 md:px-12 lg:px-24">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6 }}
					className="text-center max-w-3xl mx-auto mb-16"
				>
					<h2 className="font-display text-4xl lg:text-5xl font-light tracking-tight text-white mb-6">
						Featured <span className="text-accent">Projects</span>
					</h2>
					<p className="text-lg text-gray-400 font-light leading-relaxed">
						A selection of projects that showcase my expertise in building
						intelligent and scalable solutions.
					</p>
				</motion.div>

				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
					{projects.map((project, index) => (
						<motion.div
							key={project.title}
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.6, delay: index * 0.2 }}
							className="glass p-8 rounded-2xl hover:border-accent transition-all duration-300"
						>
							<h3 className="text-2xl font-display font-light text-white mb-4">
								{project.title}
							</h3>
							<p className="text-gray-400 font-light mb-6">
								{project.description}
							</p>
							<div className="flex flex-wrap gap-2 mb-6">
								{project.tags.map((tag) => (
									<span
										key={tag}
										className="px-3 py-1 text-sm font-light text-accent bg-accent/10 rounded-full"
									>
										{tag}
									</span>
								))}
							</div>
							<ul className="space-y-3">
								{project.highlights.map((highlight) => (
									<li
										key={highlight}
										className="flex items-center text-gray-400 font-light"
									>
										<svg
											className="w-5 h-5 text-accent mr-3 flex-shrink-0"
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
										{highlight}
									</li>
								))}
							</ul>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}
