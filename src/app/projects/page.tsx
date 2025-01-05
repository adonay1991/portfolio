"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import DynamicBackground from "@/components/ui/dynamic-background";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useConsoleArt } from "@/hooks/useConsoleArt";

const projects = [
	{
		id: "ai-architecture-consulting",
		period: "2024-P1",
		title: "AI Architecture Consulting",
		subtitle: "LLM Implementation and Process Optimization Framework",
		client: "Global Financial Institution",
		duration: "4 months",
		challenge:
			"The client needed to process and analyze vast amounts of financial documents and research papers, associate insights, and train sector-wise manual analysts while computing.",
		solution: [
			"Implemented LLM+RAG+Chain for document processing pipeline",
			"Integrated model orchestration for efficient resource usage",
			"Developed custom LLM prompting strategies",
			"Built real-time data processing workflow",
		],
		impact: [
			{
				metric: "Efficiency",
				value: "65%",
				description: "Improvement in Data Processing Efficiency",
			},
			{
				metric: "Cost",
				value: "40%",
				description: "Reduction in Operational Costs",
			},
			{
				metric: "Speed",
				value: "50x",
				description: "Improvement in Data Extraction",
			},
			{
				metric: "Accuracy",
				value: "95%",
				description: "Accuracy in Data Extraction",
			},
		],
		methodology: [
			"Agile development with continuous documentation",
			"Weekly iteration reviews",
		],
		technologies: [
			{ name: "LangChain", color: "emerald" },
			{ name: "OpenAI", color: "sky" },
			{ name: "Vector DB", color: "violet" },
			{ name: "FastAPI", color: "rose" },
			{ name: "Observability", color: "amber" },
		],
	},
	{
		id: "ai-research-development",
		period: "2023-Q4",
		title: "AI Research & Development",
		subtitle: "Advanced AI Integration in CAD/CAE Systems",
		client: "Leading Engineering Software Company",
		duration: "6 months",
		challenge:
			"The client wanted to integrate AI capabilities into their CAD/CAE software to automate design optimization and validation processes.",
		solution: [
			"Developed custom ML models for design optimization",
			"Implemented parallel processing architecture",
			"Created automated testing framework",
			"Built real-time optimization pipeline",
			"Integrated with existing CAD/CAE systems",
		],
		impact: [
			{
				metric: "Optimization",
				value: "40%",
				description: "Improvement in Design Optimization",
			},
			{
				metric: "Speed",
				value: "50%",
				description: "Faster Design Iterations",
			},
			{
				metric: "Resources",
				value: "30%",
				description: "Reduction in Computational Resources",
			},
			{
				metric: "Adoption",
				value: "85%",
				description: "User Adoption Rate",
			},
		],
		methodology: [
			"Research-driven development",
			"Continuous performance monitoring",
		],
		technologies: [
			{ name: "PyTorch", color: "orange" },
			{ name: "TensorFlow", color: "yellow" },
			{ name: "CUDA", color: "green" },
			{ name: "C++", color: "blue" },
			{ name: "Python", color: "red" },
		],
	},
	{
		id: "etl-solutions",
		period: "2023-Q3",
		title: "ETL Solutions Architecture",
		subtitle: "Enterprise-Scale Data Processing Pipeline",
		client: "Enterprise Data Analytics Firm",
		duration: "5 months",
		challenge:
			"The client needed to process millions of documents in various formats for AI training, but struggled with scalability and accuracy.",
		solution: [
			"Designed distributed ETL architecture",
			"Implemented data validation pipelines",
			"Created custom data transformations",
			"Built automated quality checks",
			"Developed monitoring dashboard",
		],
		impact: [
			{
				metric: "Time",
				value: "75%",
				description: "Reduction in Processing Time",
			},
			{
				metric: "Quality",
				value: "99%",
				description: "Data Quality Score",
			},
			{
				metric: "Volume",
				value: "5M+",
				description: "Documents Processed Daily",
			},
			{
				metric: "Savings",
				value: "60%",
				description: "Cost Savings in Data Preparation",
			},
		],
		methodology: ["Agile development with weekly written updates"],
		technologies: [
			{ name: "Apache Spark", color: "orange" },
			{ name: "Airflow", color: "sky" },
			{ name: "PostgreSQL", color: "blue" },
			{ name: "Python", color: "yellow" },
			{ name: "Elasticsearch", color: "emerald" },
		],
	},
	{
		id: "ai-systems-architecture",
		period: "2023-Q2",
		title: "AI Systems Architecture",
		subtitle: "Autonomous Agent System Implementation",
		client: "Technology Consulting Firm",
		duration: "3 months",
		challenge:
			"The client needed to implement autonomous agents for business process automation but needed guidance on scalability and best practices.",
		solution: [
			"Designed scalable agent architecture",
			"Implemented communication protocols",
			"Created monitoring systems",
			"Developed testing framework",
			"Built deployment pipeline",
		],
		impact: [
			{
				metric: "Efficiency",
				value: "60%",
				description: "Workflow Optimization",
			},
			{
				metric: "Automation",
				value: "85%",
				description: "Process Automation",
			},
			{
				metric: "Reliability",
				value: "99.9%",
				description: "System Uptime",
			},
			{
				metric: "Scalability",
				value: "1000+",
				description: "Concurrent Agents",
			},
		],
		methodology: ["Documentation-driven development"],
		technologies: [
			{ name: "LangChain", color: "emerald" },
			{ name: "FastAPI", color: "sky" },
			{ name: "Redis", color: "red" },
			{ name: "PostgreSQL", color: "blue" },
			{ name: "Docker", color: "cyan" },
		],
	},
];

export default function ProjectsPage() {
	const { scrollY } = useScroll();
	const backgroundY = useTransform(scrollY, [0, 1000], [0, 200]);
	useConsoleArt("projects");

	return (
		<main className="bg-[#0A0A0A] min-h-screen relative overflow-hidden">
			{/* Dynamic Background */}
			<DynamicBackground className="opacity-30" />

			<section className="py-24 relative">
				<div className="container">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6 }}
						className="max-w-5xl mx-auto"
					>
						{/* Enhanced Header */}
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
								Enterprise{" "}
								<span className="text-accent relative">
									AI Projects
									<motion.span
										className="absolute -bottom-2 left-0 w-full h-[1px] bg-accent"
										initial={{ scaleX: 0 }}
										animate={{ scaleX: 1 }}
										transition={{ duration: 0.8, delay: 0.6 }}
									/>
								</span>
							</motion.h1>
							<motion.p
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.6, delay: 0.3 }}
								className="text-lg text-gray-400 max-w-3xl"
							>
								A detailed look at selected enterprise AI implementations,
								showcasing measurable impact and production-ready solutions.
							</motion.p>
						</div>

						{/* Project Cards */}
						<div className="space-y-12">
							{projects.map((project, index) => (
								<motion.div
									key={project.id}
									initial={{ opacity: 0, y: 20 }}
									whileInView={{ opacity: 1, y: 0 }}
									viewport={{ once: true }}
									transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
									className="glass p-8 rounded-2xl border border-transparent hover:border-accent/30 transition-all duration-300 relative group"
								>
									{/* Accent line animation */}
									<motion.div
										className="absolute -left-2 top-0 w-1 h-full bg-accent/30 rounded-full"
										initial={{ scaleY: 0 }}
										whileInView={{ scaleY: 1 }}
										viewport={{ once: true }}
										transition={{ duration: 0.8, delay: 0.4 + index * 0.1 }}
									/>

									{/* Background gradient animation */}
									<div className="absolute inset-0 bg-gradient-to-r from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />

									<div className="relative">
										{/* Header */}
										<div className="flex items-start justify-between mb-6">
											<div>
												<div className="flex items-center gap-3 mb-2">
													<Badge
														variant="outline"
														className="text-accent border-accent/30"
													>
														{project.period}
													</Badge>
													<span className="text-sm text-gray-500">
														Duration: {project.duration}
													</span>
												</div>
												<h2 className="text-2xl font-display font-light text-white group-hover:text-accent transition-colors duration-300">
													{project.title}
												</h2>
												<p className="text-lg text-gray-400 mt-1">
													{project.subtitle}
												</p>
											</div>
										</div>

										{/* Client & Challenge */}
										<div className="mb-6">
											<div className="flex flex-col gap-4">
												<div>
													<h3 className="text-sm uppercase tracking-wider text-gray-500 mb-1">
														Client
													</h3>
													<p className="text-gray-300">{project.client}</p>
												</div>
												<div>
													<h3 className="text-sm uppercase tracking-wider text-gray-500 mb-1">
														Challenge
													</h3>
													<p className="text-gray-300">{project.challenge}</p>
												</div>
											</div>
										</div>

										{/* Solution & Impact */}
										<div className="grid md:grid-cols-2 gap-8 mb-6">
											<div>
												<h3 className="text-lg text-white mb-4">Solution</h3>
												<ul className="space-y-3">
													{project.solution.map((item) => (
														<motion.li
															key={`${project.id}-solution-${item}`}
															initial={{ opacity: 0, x: -20 }}
															whileInView={{ opacity: 1, x: 0 }}
															viewport={{ once: true }}
															transition={{
																duration: 0.4,
																delay: 0.6 + index * 0.1,
															}}
															className="flex items-start gap-3 group/item"
														>
															<div className="relative flex h-6 w-6 flex-shrink-0 items-center justify-center">
																<div className="absolute h-full w-full rounded-full bg-accent/10 group-hover/item:bg-accent/20 transition-colors duration-300" />
																<svg
																	className="relative w-4 h-4 text-accent"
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
															</div>
															<span className="text-gray-400 group-hover/item:text-white transition-colors duration-300">
																{item}
															</span>
														</motion.li>
													))}
												</ul>
											</div>

											<div>
												<h3 className="text-lg text-white mb-4">Impact</h3>
												<div className="grid grid-cols-2 gap-4">
													{project.impact.map((item, itemIndex) => (
														<motion.div
															key={item.metric}
															initial={{ opacity: 0, y: 20 }}
															whileInView={{ opacity: 1, y: 0 }}
															viewport={{ once: true }}
															transition={{
																duration: 0.4,
																delay: 0.6 + index * 0.1 + itemIndex * 0.1,
															}}
															className="group/metric"
														>
															<div className="text-3xl font-display text-white group-hover/metric:text-accent transition-colors duration-300">
																{item.value}
															</div>
															<div className="text-sm text-gray-500 mt-1">
																{item.description}
															</div>
														</motion.div>
													))}
												</div>
											</div>
										</div>

										{/* Footer */}
										<div className="grid md:grid-cols-2 gap-8 pt-6 border-t border-gray-800">
											<div>
												<h3 className="text-sm uppercase tracking-wider text-gray-500 mb-3">
													Methodology
												</h3>
												<ul className="space-y-1">
													{project.methodology.map((item) => (
														<li key={item} className="text-gray-400">
															{item}
														</li>
													))}
												</ul>
											</div>
											<div>
												<h3 className="text-sm uppercase tracking-wider text-gray-500 mb-3">
													Technologies
												</h3>
												<div className="flex flex-wrap gap-2">
													{project.technologies.map((tech) => (
														<Badge
															key={tech.name}
															variant="secondary"
															className={cn("border border-accent/20", {
																"bg-emerald-500/10 text-emerald-500":
																	tech.color === "emerald",
																"bg-sky-500/10 text-sky-500":
																	tech.color === "sky",
																"bg-violet-500/10 text-violet-500":
																	tech.color === "violet",
																"bg-rose-500/10 text-rose-500":
																	tech.color === "rose",
																"bg-amber-500/10 text-amber-500":
																	tech.color === "amber",
																"bg-orange-500/10 text-orange-500":
																	tech.color === "orange",
																"bg-yellow-500/10 text-yellow-500":
																	tech.color === "yellow",
																"bg-green-500/10 text-green-500":
																	tech.color === "green",
																"bg-blue-500/10 text-blue-500":
																	tech.color === "blue",
																"bg-red-500/10 text-red-500":
																	tech.color === "red",
																"bg-cyan-500/10 text-cyan-500":
																	tech.color === "cyan",
															})}
														>
															{tech.name}
														</Badge>
													))}
												</div>
											</div>
										</div>
									</div>
								</motion.div>
							))}
						</div>

						{/* Call to Action */}
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.6, delay: 0.8 }}
							className="glass p-8 rounded-2xl text-center mt-16 border border-transparent hover:border-accent/30 transition-all duration-300 relative group"
						>
							<h2 className="text-2xl font-display font-light text-white mb-4 group-hover:text-accent transition-colors duration-300">
								Looking for Enterprise AI Solutions?
							</h2>
							<p className="text-lg text-gray-400 mb-8">
								Let's discuss how we can implement production-ready AI systems
								that deliver measurable results for your organization.
							</p>
							<a
								href="/contact"
								className="inline-flex items-center gap-2 text-accent hover:text-white transition-colors duration-300 group-hover:gap-3"
							>
								Start a Conversation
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
					</motion.div>
				</div>
			</section>
		</main>
	);
}
