"use client";

import { motion } from "framer-motion";

const projects = [
	{
		title: "AI-Powered Analytics Platform",
		description:
			"Built a scalable analytics platform using machine learning to process and analyze large datasets in real-time.",
		tags: ["Python", "TensorFlow", "AWS", "React"],
		highlights: [
			"Reduced processing time by 60%",
			"Implemented advanced ML models",
			"Handled 1M+ daily requests",
		],
	},
	{
		title: "Enterprise Search Engine",
		description:
			"Developed a cognitive search solution using advanced RAG techniques and vector databases for improved accuracy.",
		tags: ["LangChain", "OpenAI", "FastAPI", "PostgreSQL"],
		highlights: [
			"Enhanced search accuracy by 40%",
			"Integrated multiple data sources",
			"Real-time indexing system",
		],
	},
	{
		title: "Cloud Migration Framework",
		description:
			"Created a framework for seamless migration of legacy systems to cloud infrastructure with zero downtime.",
		tags: ["Azure", "Terraform", "Docker", "Kubernetes"],
		highlights: [
			"Zero downtime migration",
			"Automated deployment pipeline",
			"Cost reduction of 35%",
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
