import { motion } from "framer-motion";

const fadeInUp = {
	initial: { opacity: 0, y: 20 },
	animate: { opacity: 1, y: 0 },
	transition: { duration: 0.6 },
};

const expertiseItems = [
	"LLM Framework Integration & Fine-tuning",
	"Autonomous Agent Systems & Workflow Automation",
	"RAG Architectures for Enterprise Scale",
	"Production-Grade MLOps Implementation",
	"AI-Enhanced Data Processing Systems",
	"Custom Model Development & Optimization",
];

export default function ExpertiseOverview() {
	return (
		<motion.div variants={fadeInUp}>
			<h2 className="text-4xl lg:text-5xl font-display font-light tracking-tight text-white mb-8">
				AI Architecture & Engineering Excellence
			</h2>
			<div className="max-w-3xl space-y-6 text-gray-400 font-light">
				<p className="text-lg leading-relaxed">
					Since 2015, I've evolved from traditional machine learning frameworks
					to advanced language models and autonomous systems. My journey in AI
					combines deep technical expertise with a focus on building secure,
					scalable, and cost-efficient production systems.
				</p>
				<p className="text-lg leading-relaxed">Core areas of expertise:</p>
			</div>

			<div className="mt-12 grid sm:grid-cols-2 gap-6">
				{expertiseItems.map((item) => (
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
					intelligent decisions. I integrate RAG pipelines and advanced LLM
					capabilities to create robust solutions for enterprise environments.
				</p>
			</div>
		</motion.div>
	);
}
