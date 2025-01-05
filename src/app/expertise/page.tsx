"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import MetricCard from "@/components/ui/metric-card";
import CapabilityList from "@/components/ui/capability-list";
import { useConsoleArt } from "@/hooks/useConsoleArt";

const expertiseAreas = [
	{
		title: "Multi-Agent Systems & RAG",
		description:
			"Specialized in designing intelligent systems where autonomous agents collaborate through RAG architectures, combining enterprise knowledge with advanced reasoning capabilities.",
		capabilities: [
			{
				name: "Agent orchestration frameworks",
				description:
					"Design and implementation of scalable frameworks for managing multiple AI agents in production environments.",
			},
			{
				name: "RAG-enhanced decision making",
				description:
					"Integration of Retrieval Augmented Generation to improve agent decision-making with enterprise knowledge.",
			},
			{
				name: "Secure agent communication",
				description:
					"Implementation of secure protocols for inter-agent communication and data exchange.",
			},
			{
				name: "Knowledge integration pipelines",
				description:
					"Development of efficient pipelines for integrating and updating enterprise knowledge bases.",
			},
			{
				name: "Real-time reasoning systems",
				description:
					"Building systems capable of real-time reasoning and decision-making with minimal latency.",
			},
		],
		metrics: [
			{
				label: "efficiency",
				value: "60% faster",
				description:
					"Measured improvement in processing time compared to traditional approaches",
			},
			{
				label: "accuracy",
				value: "95%",
				description: "Decision accuracy in production environments",
			},
			{
				label: "scale",
				value: "10K+ daily",
				description: "Number of events processed daily in production",
			},
		],
	},
	{
		title: "Large Language Models (LLMs)",
		description:
			"Production-focused LLM implementations that balance performance, cost, and reliability. Specialized in enterprise-grade deployments with measurable ROI.",
		capabilities: [
			{
				name: "Hybrid deployment architectures",
				description:
					"Optimized deployment strategies combining cloud and on-premise resources for maximum efficiency.",
			},
			{
				name: "Advanced prompt engineering",
				description:
					"Sophisticated prompt design techniques to achieve consistent and reliable model outputs.",
			},
			{
				name: "Custom model fine-tuning",
				description:
					"Specialized model adaptation for specific domain requirements and use cases.",
			},
			{
				name: "Cost optimization strategies",
				description:
					"Implementation of efficient resource utilization and caching strategies to minimize operational costs.",
			},
			{
				name: "Enterprise security compliance",
				description:
					"Ensuring LLM deployments meet strict enterprise security and privacy requirements.",
			},
		],
		metrics: [
			{
				label: "uptime",
				value: "99.9%",
				description: "System availability in production environments",
			},
			{
				label: "cost",
				value: "-40%",
				description:
					"Average cost reduction compared to baseline implementations",
			},
			{
				label: "latency",
				value: "<1s",
				description: "Average response time for model inference",
			},
		],
	},
	{
		title: "Enterprise AI Integration",
		description:
			"Bridging traditional enterprise systems with modern AI capabilities. Focused on secure, scalable, and maintainable integrations.",
		capabilities: [
			{
				name: "Legacy system compatibility",
				description:
					"Seamless integration with existing enterprise infrastructure and legacy systems.",
			},
			{
				name: "Distributed architectures",
				description:
					"Design of robust distributed systems for scalable AI deployments.",
			},
			{
				name: "Real-time data processing",
				description:
					"High-performance data processing pipelines for real-time AI applications.",
			},
			{
				name: "Security & compliance",
				description:
					"Implementation of enterprise-grade security measures and compliance protocols.",
			},
			{
				name: "Scalable infrastructure",
				description:
					"Design of infrastructure that scales efficiently with growing demands.",
			},
		],
		metrics: [
			{
				label: "integration",
				value: "100%",
				description: "Complete legacy system support and compatibility",
			},
			{
				label: "security",
				value: "0",
				description: "Zero security incidents in production",
			},
			{
				label: "reliability",
				value: "99.9%",
				description: "System availability and reliability rate",
			},
		],
	},
	{
		title: "MLOps & Infrastructure",
		description:
			"Building and maintaining production AI systems with focus on reliability, monitoring, and operational excellence.",
		capabilities: [
			{
				name: "Automated deployment pipelines",
				description:
					"Implementation of efficient CI/CD pipelines for AI model deployment.",
			},
			{
				name: "Performance monitoring",
				description:
					"Comprehensive monitoring systems for AI model performance and health.",
			},
			{
				name: "Resource optimization",
				description:
					"Efficient resource allocation and utilization strategies.",
			},
			{
				name: "Scaling strategies",
				description:
					"Implementation of effective scaling solutions for growing workloads.",
			},
			{
				name: "Incident response systems",
				description:
					"Robust systems for quick detection and resolution of production issues.",
			},
		],
		metrics: [
			{
				label: "deployment",
				value: "70% faster",
				description: "Improvement in deployment speed with automated pipelines",
			},
			{
				label: "efficiency",
				value: "+45%",
				description: "Resource utilization optimization achieved",
			},
			{
				label: "uptime",
				value: "99.99%",
				description: "System availability in production",
			},
		],
	},
];

export default function ExpertisePage() {
	const { scrollY } = useScroll();
	const backgroundY = useTransform(scrollY, [0, 1000], [0, 200]);
	useConsoleArt("expertise");

	return (
		<main className="bg-[#0A0A0A] min-h-screen relative overflow-hidden">
			{/* Dynamic Background */}
			<motion.div
				className="absolute inset-0 opacity-30"
				style={{ y: backgroundY }}
			>
				<div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent" />
				<div className="absolute inset-0 bg-[url('/grid.svg')] bg-repeat opacity-10" />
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
								AI{" "}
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
								Specialized in enterprise-grade AI solutions with a focus on
								production reliability, measurable impact, and efficient async
								collaboration.
							</motion.div>
						</div>

						{/* Enhanced Expertise Areas */}
						<div className="space-y-16">
							<div className="grid gap-8">
								{expertiseAreas.map((area, index) => (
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
														items={area.capabilities}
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
																{...metric}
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

							{/* Call to Action */}
							<motion.div
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.6, delay: 1.2 }}
								className="glass p-8 rounded-2xl text-center mt-16"
							>
								<h2 className="text-2xl font-display font-light text-white mb-4">
									Ready to Build Something Impactful?
								</h2>
								<p className="text-gray-400 mb-8">
									Let's discuss how we can implement production-ready AI
									solutions for your enterprise needs.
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
						</div>
					</motion.div>
				</div>
			</section>
		</main>
	);
}
