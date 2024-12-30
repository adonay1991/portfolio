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
					With 18+ years in the industry, I've evolved from traditional machine
					learning frameworks to advanced language models and autonomous
					systems. I've helped industry leaders like Google, BBVA, and Santander
					transform their AI capabilities, combining deep technical expertise
					with a focus on building secure, scalable, and cost-efficient
					production systems.
				</p>
				<p className="text-lg leading-relaxed">Core areas of expertise:</p>
			</div>

			<div className="mt-12 grid sm:grid-cols-2 gap-6">
				{expertiseItems.map((item, index) => (
					<motion.div
						key={item}
						initial={{ opacity: 0, x: -20 }}
						whileInView={{ opacity: 1, x: 0 }}
						viewport={{ once: true }}
						transition={{
							duration: 0.5,
							delay: index * 0.1,
							ease: [0.16, 1, 0.3, 1],
						}}
						className="flex items-center gap-4 text-gray-400 group"
					>
						<motion.div
							initial={{ scale: 0.5 }}
							whileInView={{ scale: 1 }}
							viewport={{ once: true }}
							transition={{
								duration: 0.5,
								delay: index * 0.1 + 0.2,
								ease: [0.16, 1, 0.3, 1],
							}}
							className="relative"
						>
							<div className="w-2 h-2 rounded-full bg-accent/30 group-hover:bg-accent/60 transition-colors duration-300" />
							<motion.div
								className="absolute inset-0 rounded-full bg-accent/20"
								initial={{ scale: 1 }}
								whileHover={{ scale: 2.5 }}
								transition={{ duration: 0.3 }}
							/>
						</motion.div>
						<motion.span
							initial={{ opacity: 0 }}
							whileInView={{ opacity: 1 }}
							viewport={{ once: true }}
							transition={{
								duration: 0.5,
								delay: index * 0.1 + 0.3,
								ease: [0.16, 1, 0.3, 1],
							}}
							className="text-lg font-light group-hover:text-white transition-colors duration-300"
						>
							{item}
						</motion.span>
					</motion.div>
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
