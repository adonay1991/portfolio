import { motion } from "framer-motion";

const fadeInUp = {
	initial: { opacity: 0, y: 20 },
	animate: { opacity: 1, y: 0 },
	transition: { duration: 0.6 },
};

export default function SeoContent() {
	return (
		<section className="py-24 bg-[#0A0A0A]">
			<div className="container">
				<motion.div
					initial="initial"
					whileInView="animate"
					viewport={{ once: true, margin: "-50px" }}
					className="space-y-32"
				>
					<motion.div variants={fadeInUp}>
						<h2 className="text-4xl lg:text-5xl font-display font-light tracking-tight text-white mb-8">
							AI Architecture & Engineering Excellence
						</h2>
						<div className="max-w-3xl space-y-6 text-gray-400 font-light">
							<p className="text-lg leading-relaxed">
								Since 2015, I've evolved from traditional machine learning
								frameworks to advanced language models and autonomous systems.
								My journey in AI combines deep technical expertise with a focus
								on building secure, scalable, and cost-efficient production
								systems.
							</p>
							<p className="text-lg leading-relaxed">
								Core areas of expertise:
							</p>
						</div>

						<div className="mt-12 grid sm:grid-cols-2 gap-6">
							{[
								"LLM Framework Integration & Fine-tuning",
								"Autonomous Agent Systems & Workflow Automation",
								"RAG Architectures for Enterprise Scale",
								"Production-Grade MLOps Implementation",
								"AI-Enhanced Data Processing Systems",
								"Custom Model Development & Optimization",
							].map((item) => (
								<div
									key={item}
									className="flex items-center gap-4 text-gray-400 group"
								>
									<div className="w-2 h-2 rounded-full bg-accent/30 group-hover:bg-accent/60 transition-colors duration-300" />
									<span className="text-lg font-light">{item}</span>
								</div>
							))}
						</div>

						<div className="max-w-3xl mt-12">
							<p className="text-lg leading-relaxed text-gray-400 font-light">
								My expertise extends to designing architectures where autonomous
								agents process workflows, analyze security events, and make
								intelligent decisions. I integrate RAG pipelines and advanced
								LLM capabilities to create robust solutions for enterprise
								environments.
							</p>
						</div>
					</motion.div>

					<motion.div variants={fadeInUp} className="mt-32">
						<h2 className="text-4xl lg:text-5xl font-display font-light tracking-tight text-white mb-12">
							Why Work With Me?
						</h2>
						<div className="grid sm:grid-cols-2 gap-8">
							{[
								{
									title: "Deep Technical Expertise",
									description:
										"With experience since 2015 in AI systems, I bring comprehensive knowledge of both traditional ML frameworks and cutting-edge AI technologies.",
								},
								{
									title: "Architecture & Integration",
									description:
										"Specialized in designing secure, scalable architectures that integrate seamlessly with existing enterprise systems and workflows.",
								},
								{
									title: "Production-First Approach",
									description:
										"Focus on building systems that excel in production environments, with emphasis on monitoring, scalability, and continuous optimization.",
								},
								{
									title: "Innovation with Purpose",
									description:
										"Committed to implementing AI solutions that deliver real business value, combining technical innovation with practical application.",
								},
							].map((item) => (
								<motion.div
									key={item.title}
									variants={fadeInUp}
									className="glass p-8 rounded-2xl hover:border-accent transition-all duration-300"
								>
									<h3 className="text-2xl font-display font-light text-white mb-4">
										{item.title}
									</h3>
									<p className="text-gray-400 font-light leading-relaxed">
										{item.description}
									</p>
								</motion.div>
							))}
						</div>
					</motion.div>
				</motion.div>
			</div>
		</section>
	);
}
