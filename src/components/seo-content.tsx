import { motion } from "framer-motion";

const fadeInUp = {
	initial: { opacity: 0, y: 20 },
	animate: { opacity: 1, y: 0 },
	transition: { duration: 0.6 },
};

export default function SeoContent() {
	return (
		<section className="w-full py-20 bg-[#0A0A0A]">
			<div className="container">
				<motion.div
					initial="initial"
					whileInView="animate"
					viewport={{ once: true, margin: "-50px" }}
					className="max-w-4xl mx-auto px-4 space-y-24"
				>
					<motion.div variants={fadeInUp} className="space-y-8">
						<h2 className="text-3xl md:text-4xl font-display text-white/90">
							AI & ML Solutions for Enterprise Innovation
						</h2>
						<div className="prose prose-invert prose-gray max-w-none prose-p:text-gray-400 prose-li:text-gray-400 prose-p:leading-relaxed">
							<p className="text-[0.95rem]">
								As an AI and Software Engineering Leader, I specialize in
								developing cutting-edge artificial intelligence and machine
								learning solutions that transform business operations. With
								extensive experience in multi-agent systems, RAG architectures,
								and enterprise AI implementations, I help organizations leverage
								advanced technology to achieve their strategic objectives.
							</p>
							<p className="text-[0.95rem]">
								My expertise spans across various domains including:
							</p>
							<ul className="grid sm:grid-cols-2 gap-3 text-[0.85rem] mt-4">
								<li className="flex items-center gap-2">
									<span className="w-1 h-1 rounded-full bg-accent/50" />
									Large Language Model (LLM) Implementation & Fine-tuning
								</li>
								<li className="flex items-center gap-2">
									<span className="w-1 h-1 rounded-full bg-accent/50" />
									Multi-agent AI Systems Architecture
								</li>
								<li className="flex items-center gap-2">
									<span className="w-1 h-1 rounded-full bg-accent/50" />
									Retrieval-Augmented Generation (RAG) Solutions
								</li>
								<li className="flex items-center gap-2">
									<span className="w-1 h-1 rounded-full bg-accent/50" />
									Enterprise AI Integration & Scaling
								</li>
								<li className="flex items-center gap-2">
									<span className="w-1 h-1 rounded-full bg-accent/50" />
									Cloud-native AI Infrastructure
								</li>
								<li className="flex items-center gap-2">
									<span className="w-1 h-1 rounded-full bg-accent/50" />
									Machine Learning Operations (MLOps)
								</li>
							</ul>
							<p className="text-[0.95rem]">
								Working with industry leaders across banking, retail, and
								technology sectors, I've delivered innovative solutions that
								drive real business value. My approach combines technical
								excellence with strategic thinking, ensuring that AI
								implementations not only meet current needs but are also
								future-proof and scalable.
							</p>
						</div>
					</motion.div>

					<motion.div variants={fadeInUp} className="space-y-10">
						<h2 className="text-3xl md:text-4xl font-display text-white/90">
							Why Partner With Me?
						</h2>
						<div className="grid sm:grid-cols-2 gap-6">
							<motion.div
								variants={fadeInUp}
								className="group space-y-3 p-6 rounded-sm bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-300"
							>
								<h3 className="text-lg text-accent/80 font-light">
									Technical Excellence
								</h3>
								<p className="text-gray-400 text-[0.9rem] leading-relaxed">
									Deep expertise in AI/ML technologies, software architecture,
									and enterprise systems integration, backed by years of
									hands-on experience with industry leaders.
								</p>
							</motion.div>
							<motion.div
								variants={fadeInUp}
								className="group space-y-3 p-6 rounded-sm bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-300"
							>
								<h3 className="text-lg text-accent/80 font-light">
									Strategic Approach
								</h3>
								<p className="text-gray-400 text-[0.9rem] leading-relaxed">
									Focus on delivering business value through innovative
									solutions that align with your organizational goals and scale
									with your needs.
								</p>
							</motion.div>
							<motion.div
								variants={fadeInUp}
								className="group space-y-3 p-6 rounded-sm bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-300"
							>
								<h3 className="text-lg text-accent/80 font-light">
									Enterprise Experience
								</h3>
								<p className="text-gray-400 text-[0.9rem] leading-relaxed">
									Proven track record of successful implementations with major
									corporations across diverse industries and complex technical
									environments.
								</p>
							</motion.div>
							<motion.div
								variants={fadeInUp}
								className="group space-y-3 p-6 rounded-sm bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-300"
							>
								<h3 className="text-lg text-accent/80 font-light">
									Future-Ready Solutions
								</h3>
								<p className="text-gray-400 text-[0.9rem] leading-relaxed">
									Development of scalable, maintainable systems that leverage
									cutting-edge technology while ensuring long-term
									sustainability.
								</p>
							</motion.div>
						</div>
					</motion.div>
				</motion.div>
			</div>
		</section>
	);
}
