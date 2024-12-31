"use client";

import { motion } from "framer-motion";

const projects = [
	{
		title: "AI Architecture Consulting",
		client: "Global Financial Institution",
		description:
			"Led technical evaluation and implementation of LLM orchestration frameworks for enterprise-scale financial research, optimizing data processing workflows and analytical capabilities.",
		challenge:
			"The client needed to process and analyze vast amounts of financial documents and research papers to extract actionable insights, but their existing workflow was manual and time-consuming.",
		solution: [
			"Implemented LangChain for document processing pipeline",
			"Integrated vector databases for efficient similarity search",
			"Developed custom LLM prompting strategies",
			"Created automated data extraction workflows",
			"Built scalable MLOps infrastructure",
		],
		impact: {
			efficiency: "65% improvement in data processing efficiency",
			cost: "40% reduction in operational costs",
			scale: "Processing 100k+ documents daily",
			accuracy: "95% accuracy in data extraction",
		},
		technologies: [
			"LangChain",
			"LlamaIndex",
			"Vector DBs",
			"MLOps",
			"Python",
			"Docker",
			"Kubernetes",
		],
		methodology: "Async-first implementation with comprehensive documentation",
		duration: "4 months",
		date: "2024-01",
	},
	{
		title: "AI Research & Development",
		client: "Leading Engineering Software Company",
		description:
			"Conducted comprehensive analysis on AI integration in CAD/CAE software systems, developing advanced solutions for generative design optimization and simulation capabilities.",
		challenge:
			"The client wanted to integrate AI capabilities into their CAD/CAE software to automate design optimization, but faced challenges with performance and accuracy.",
		solution: [
			"Developed custom ML models for design optimization",
			"Implemented parallel processing architecture",
			"Created automated testing framework",
			"Built real-time optimization pipeline",
			"Integrated with existing CAD systems",
		],
		impact: {
			optimization: "40% improvement in design optimization",
			speed: "60% faster design iterations",
			resources: "50% reduction in computational resources",
			adoption: "85% user adoption rate",
		},
		technologies: [
			"PyTorch",
			"TensorFlow",
			"CAD/CAE APIs",
			"CUDA",
			"C++",
			"Python",
		],
		methodology: "Iterative development with continuous performance monitoring",
		duration: "6 months",
		date: "2023-09",
	},
	{
		title: "ETL Solutions Architecture",
		client: "Enterprise Data Analytics Firm",
		description:
			"Architected and implemented enterprise-scale data processing pipelines for unstructured document analysis and LLM training data preparation through advanced ETL workflows.",
		challenge:
			"The client needed to process millions of documents in various formats for AI training, but struggled with scalability and accuracy.",
		solution: [
			"Designed distributed ETL architecture",
			"Implemented data validation pipelines",
			"Created custom data transformers",
			"Built automated quality checks",
			"Developed monitoring dashboard",
		],
		impact: {
			time: "75% reduction in processing time",
			quality: "99% data quality score",
			volume: "5M+ documents processed daily",
			savings: "60% cost savings in data preparation",
		},
		technologies: [
			"Apache Spark",
			"Airflow",
			"MongoDB",
			"Python",
			"Docker",
			"Elasticsearch",
		],
		methodology: "Agile development with weekly written updates",
		duration: "5 months",
		date: "2023-06",
	},
	{
		title: "AI Systems Architecture",
		client: "Technology Consulting Firm",
		description:
			"Delivered strategic consulting on generative AI architectures, specializing in autonomous agent systems and enterprise-scale implementations for business process optimization.",
		challenge:
			"The client wanted to implement autonomous agents for business process automation but needed guidance on architecture and best practices.",
		solution: [
			"Designed scalable agent architecture",
			"Implemented communication protocols",
			"Created monitoring systems",
			"Developed testing framework",
			"Built deployment pipeline",
		],
		impact: {
			efficiency: "60% workflow optimization",
			automation: "80% process automation",
			reliability: "99.9% system uptime",
			scalability: "Supports 1000+ concurrent agents",
		},
		technologies: [
			"LangChain",
			"AutoGPT",
			"Redis",
			"PostgreSQL",
			"FastAPI",
			"Docker",
		],
		methodology: "Documentation-driven development",
		duration: "3 months",
		date: "2023-03",
	},
];

export default function ProjectsPage() {
	return (
		<main className="bg-[#0A0A0A] min-h-screen">
			<section className="py-24">
				<div className="container">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6 }}
						className="max-w-6xl mx-auto"
					>
						{/* Header */}
						<div className="mb-16 text-center">
							<motion.h1
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.6, delay: 0.2 }}
								className="text-5xl lg:text-6xl font-display font-light tracking-tight text-white mb-6"
							>
								Enterprise AI Projects
							</motion.h1>
							<motion.div
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.6, delay: 0.3 }}
								className="text-lg text-gray-400 max-w-3xl mx-auto"
							>
								A detailed look at selected enterprise AI implementations,
								showcasing measurable impact and production-ready solutions.
							</motion.div>
						</div>

						{/* Projects */}
						<div className="space-y-16">
							{projects.map((project, index) => (
								<motion.div
									key={project.title}
									initial={{ opacity: 0, y: 20 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{
										duration: 0.6,
										delay: 0.4 + index * 0.1,
									}}
									className="glass p-8 rounded-2xl border border-transparent hover:border-accent/30 transition-all duration-300"
								>
									<div className="grid lg:grid-cols-3 gap-8">
										{/* Project Overview */}
										<div className="lg:col-span-2">
											<div className="flex items-center gap-4 mb-4">
												<h2 className="text-2xl font-display font-light text-white">
													{project.title}
												</h2>
												<time className="text-sm text-accent font-mono">
													{project.date}
												</time>
											</div>
											<p className="text-gray-400 mb-6">
												{project.description}
											</p>
											<div className="mb-6">
												<h3 className="text-lg text-white mb-2">Client</h3>
												<p className="text-gray-400">{project.client}</p>
											</div>
											<div className="mb-6">
												<h3 className="text-lg text-white mb-2">Challenge</h3>
												<p className="text-gray-400">{project.challenge}</p>
											</div>
										</div>

										{/* Project Details */}
										<div>
											<div className="mb-6">
												<h3 className="text-lg text-white mb-3">Duration</h3>
												<p className="text-gray-400">{project.duration}</p>
											</div>
											<div className="mb-6">
												<h3 className="text-lg text-white mb-3">Methodology</h3>
												<p className="text-gray-400">{project.methodology}</p>
											</div>
											<div className="mb-6">
												<h3 className="text-lg text-white mb-3">
													Technologies
												</h3>
												<div className="flex flex-wrap gap-2">
													{project.technologies.map((tech) => (
														<span
															key={tech}
															className="text-xs font-medium text-accent/90 font-mono px-2.5 py-1 rounded-full bg-accent/10 border border-accent/20"
														>
															{tech}
														</span>
													))}
												</div>
											</div>
										</div>
									</div>

									{/* Solution & Impact */}
									<div className="grid lg:grid-cols-2 gap-8 mt-8">
										<div>
											<h3 className="text-lg text-white mb-4">Solution</h3>
											<ul className="space-y-2">
												{project.solution.map((item) => (
													<li
														key={item}
														className="flex items-start gap-2 text-gray-400"
													>
														<span className="text-accent mt-1">•</span>
														{item}
													</li>
												))}
											</ul>
										</div>
										<div>
											<h3 className="text-lg text-white mb-4">Impact</h3>
											<ul className="space-y-2">
												{Object.entries(project.impact).map(([key, value]) => (
													<li
														key={key}
														className="flex items-start gap-2 text-gray-400"
													>
														<span className="text-accent mt-1">•</span>
														<span className="capitalize">
															{key.replace("_", " ")}:{" "}
															<span className="text-white">{value}</span>
														</span>
													</li>
												))}
											</ul>
										</div>
									</div>
								</motion.div>
							))}
						</div>

						{/* Call to Action */}
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.6, delay: 1.2 }}
							className="glass p-8 rounded-2xl text-center mt-16"
						>
							<h2 className="text-2xl font-display font-light text-white mb-4">
								Looking for Enterprise AI Solutions?
							</h2>
							<p className="text-gray-400 mb-8">
								Let's discuss how we can implement production-ready AI systems
								that deliver measurable results for your organization.
							</p>
							<a
								href="/contact"
								className="inline-flex items-center gap-2 text-accent hover:text-white transition-colors duration-300"
							>
								Start a Conversation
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
						</motion.div>
					</motion.div>
				</div>
			</section>
		</main>
	);
}
