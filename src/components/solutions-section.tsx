import { motion } from "framer-motion";

export default function SolutionsSection() {
	return (
		<section className="py-24 bg-[#0A0A0A]">
			<div className="container">
				<motion.div
					initial="initial"
					whileInView="animate"
					viewport={{ once: true, margin: "-50px" }}
					className="space-y-16"
				>
					<div className="max-w-3xl">
						<h2 className="text-3xl lg:text-4xl font-display font-light tracking-tight text-white mb-8">
							Enterprise AI <span className="text-accent">Solutions</span>
						</h2>
						<p className="text-gray-400 text-lg mb-8">
							With 18+ years in the industry, I've evolved from traditional
							machine learning frameworks to advanced language models and
							autonomous systems. I've helped industry leaders like Google,
							BBVA, and Santander transform their AI capabilities, combining
							deep technical expertise with a focus on building secure,
							scalable, and cost-efficient production systems.
						</p>
					</div>

					<div className="grid lg:grid-cols-2 gap-16">
						<div className="space-y-12">
							<div>
								<h3 className="text-xl font-display text-white mb-4">
									LLM Solutions & RAG Systems
								</h3>
								<ul className="space-y-4 text-gray-400">
									<li className="flex gap-3">
										<span className="text-accent">→</span>
										Custom LLM framework integration with efficient prompt
										engineering
									</li>
									<li className="flex gap-3">
										<span className="text-accent">→</span>
										Enterprise-grade RAG architectures with vector databases
									</li>
									<li className="flex gap-3">
										<span className="text-accent">→</span>
										Cost optimization and performance tuning for production
									</li>
								</ul>
							</div>
							<div>
								<h3 className="text-xl font-display text-white mb-4">
									AI Infrastructure & MLOps
								</h3>
								<ul className="space-y-4 text-gray-400">
									<li className="flex gap-3">
										<span className="text-accent">→</span>
										Production-grade MLOps implementation and monitoring
									</li>
									<li className="flex gap-3">
										<span className="text-accent">→</span>
										Scalable data processing pipelines for AI training
									</li>
									<li className="flex gap-3">
										<span className="text-accent">→</span>
										Secure and efficient model deployment strategies
									</li>
								</ul>
							</div>
						</div>

						<div className="space-y-12">
							<div>
								<h3 className="text-xl font-display text-white mb-4">
									Autonomous Systems
								</h3>
								<ul className="space-y-4 text-gray-400">
									<li className="flex gap-3">
										<span className="text-accent">→</span>
										Autonomous agent architectures for workflow automation
									</li>
									<li className="flex gap-3">
										<span className="text-accent">→</span>
										Intelligent decision-making systems with LLM integration
									</li>
									<li className="flex gap-3">
										<span className="text-accent">→</span>
										Multi-agent systems for complex business processes
									</li>
								</ul>
							</div>
							<div>
								<h3 className="text-xl font-display text-white mb-4">
									Custom AI Development
								</h3>
								<ul className="space-y-4 text-gray-400">
									<li className="flex gap-3">
										<span className="text-accent">→</span>
										Tailored AI models for specific business needs
									</li>
									<li className="flex gap-3">
										<span className="text-accent">→</span>
										Integration with existing enterprise systems
									</li>
									<li className="flex gap-3">
										<span className="text-accent">→</span>
										Performance optimization and system maintenance
									</li>
								</ul>
							</div>
						</div>
					</div>

					<div className="max-w-3xl pt-8">
						<p className="text-gray-400">
							My expertise extends to designing architectures where autonomous
							agents process workflows, analyze security events, and make
							intelligent decisions. I integrate RAG pipelines and advanced LLM
							capabilities to create robust solutions for enterprise
							environments, always focusing on measurable business impact and
							long-term scalability.
						</p>
					</div>
				</motion.div>
			</div>
		</section>
	);
}
