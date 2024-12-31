import { motion } from "framer-motion";

export default function ExpertiseOverview() {
	return (
		<section className="py-24 bg-[#0A0A0A]">
			<div className="container">
				<div className="max-w-4xl">
					<h2 className="text-3xl lg:text-4xl font-display font-light tracking-tight text-white mb-8">
						AI Architecture & Engineering Excellence
					</h2>
					<p className="text-gray-400 mb-16 text-lg">
						With 18+ years in the industry, I've evolved from enterprise
						software development at companies like Google, BBVA, and Santander
						to specializing in advanced AI systems. This unique journey,
						combining deep technical expertise from large-scale projects with
						cutting-edge AI knowledge, enables me to build secure, scalable, and
						cost-efficient production systems that truly integrate with
						enterprise environments.
					</p>
				</div>

				<div className="grid sm:grid-cols-2 gap-12">
					<div className="relative group">
						<div className="absolute -inset-1 bg-gradient-to-r from-accent/20 to-transparent rounded-lg blur opacity-0 group-hover:opacity-100 transition duration-500" />
						<div className="relative">
							<h3 className="text-xl font-display font-light text-white mb-4 flex items-center gap-3">
								<span className="text-accent">#1</span>
								LLM Integration & Fine-tuning
							</h3>
							<p className="text-gray-400 pl-8 border-l border-accent/20 group-hover:border-accent/40 transition-colors duration-300">
								Custom LLM implementations with efficient prompt engineering and
								fine-tuning. Focus on cost optimization and practical business
								applications. Specialized in production-ready frameworks and
								enterprise-scale deployments.
							</p>
						</div>
					</div>

					<div className="relative group">
						<div className="absolute -inset-1 bg-gradient-to-r from-accent/20 to-transparent rounded-lg blur opacity-0 group-hover:opacity-100 transition duration-500" />
						<div className="relative">
							<h3 className="text-xl font-display font-light text-white mb-4 flex items-center gap-3">
								<span className="text-accent">#2</span>
								RAG Systems & Knowledge Management
							</h3>
							<p className="text-gray-400 pl-8 border-l border-accent/20 group-hover:border-accent/40 transition-colors duration-300">
								Enterprise-grade retrieval systems with vector databases.
								Emphasis on accuracy, performance, and seamless integration with
								existing knowledge bases. Proven track record in large-scale
								implementations.
							</p>
						</div>
					</div>

					<div className="relative group">
						<div className="absolute -inset-1 bg-gradient-to-r from-accent/20 to-transparent rounded-lg blur opacity-0 group-hover:opacity-100 transition duration-500" />
						<div className="relative">
							<h3 className="text-xl font-display font-light text-white mb-4 flex items-center gap-3">
								<span className="text-accent">#3</span>
								Autonomous Agent Systems
							</h3>
							<p className="text-gray-400 pl-8 border-l border-accent/20 group-hover:border-accent/40 transition-colors duration-300">
								Designing architectures where autonomous agents process
								workflows, analyze security events, and make intelligent
								decisions. Specialized in multi-agent systems for complex
								business processes with LLM integration.
							</p>
						</div>
					</div>

					<div className="relative group">
						<div className="absolute -inset-1 bg-gradient-to-r from-accent/20 to-transparent rounded-lg blur opacity-0 group-hover:opacity-100 transition duration-500" />
						<div className="relative">
							<h3 className="text-xl font-display font-light text-white mb-4 flex items-center gap-3">
								<span className="text-accent">#4</span>
								Production MLOps & Infrastructure
							</h3>
							<p className="text-gray-400 pl-8 border-l border-accent/20 group-hover:border-accent/40 transition-colors duration-300">
								End-to-end MLOps implementation with comprehensive monitoring.
								Focus on secure deployment strategies, scalable training
								pipelines, and efficient system maintenance. Built for
								enterprise-scale requirements.
							</p>
						</div>
					</div>
				</div>

				<div className="max-w-3xl mt-16">
					<p className="text-gray-400 text-lg">
						My approach combines deep technical expertise with structured async
						collaboration, ensuring efficient progress and clear communication.
						Every solution is built with a focus on measurable business impact
						and long-term scalability, backed by comprehensive documentation and
						proven methodologies.
					</p>
				</div>
			</div>
		</section>
	);
}
