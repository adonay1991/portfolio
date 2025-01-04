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
						With 18+ years in software engineering and specializing in AI since
						2015, I bridge enterprise systems expertise with advanced AI
						architectures. Starting with TensorFlow and traditional ML, I've
						evolved to designing intelligent multi-agent systems and RAG
						architectures. My focus is on building production-ready AI platforms
						that deliver measurable impact while ensuring security, scalability,
						and cost-effectiveness.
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
								Practical implementation of LLMs in production environments,
								with proven track record of reducing costs by up to 40% through
								efficient prompt engineering. Recent projects include customer
								service automation achieving 85% accurate responses and document
								processing systems handling 100K+ documents monthly.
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
								Specialized in building retrieval systems that actually work in
								real-world scenarios. Recent implementations include legal
								document analysis systems processing 1M+ documents with 92%
								accuracy and enterprise knowledge bases reducing query time from
								hours to seconds.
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
								From concept to production: building practical autonomous
								systems that deliver real business value. Successfully
								implemented workflow automation reducing processing time by 60%
								and security monitoring systems capable of handling 10K+ events
								daily with 95% accuracy in threat detection.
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
								Hands-on experience in building and scaling AI infrastructure.
								Implemented CI/CD pipelines reducing deployment time by 70% and
								monitoring systems that cut incident response time from hours to
								minutes. Expertise in cost-efficient scaling from PoC to
								production.
							</p>
						</div>
					</div>
				</div>

				<div className="max-w-3xl mt-16">
					<p className="text-gray-400 text-lg">
						I believe in transparent, results-driven development. My methodology
						combines technical expertise with practical business sense, ensuring
						every solution delivers measurable impact. Whether you're starting
						your AI journey or scaling existing systems, I provide clear
						documentation, proven implementation patterns, and sustainable
						architectural decisions.
					</p>
				</div>
			</div>
		</section>
	);
}
