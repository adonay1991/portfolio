import { motion } from "framer-motion";

const fadeInUp = {
	initial: { opacity: 0, y: 20 },
	animate: { opacity: 1, y: 0 },
	transition: { duration: 0.6 },
};

export default function ExpertiseOverview() {
	return (
		<div className="mt-24">
			<h2 className="text-3xl lg:text-4xl font-display font-light tracking-tight text-white mb-8">
				AI Architecture & Engineering Excellence
			</h2>
			<p className="text-gray-400 mb-16 max-w-3xl">
				With 18+ years in the industry, I've specialized in helping
				organizations implement practical AI solutions through structured,
				async-first collaboration. My expertise spans across key areas that
				enable successful AI adoption.
			</p>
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
							applications.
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
							Enterprise-grade retrieval systems with vector databases. Emphasis
							on accuracy, performance, and seamless integration with existing
							knowledge bases.
						</p>
					</div>
				</div>
				<div className="relative group">
					<div className="absolute -inset-1 bg-gradient-to-r from-accent/20 to-transparent rounded-lg blur opacity-0 group-hover:opacity-100 transition duration-500" />
					<div className="relative">
						<h3 className="text-xl font-display font-light text-white mb-4 flex items-center gap-3">
							<span className="text-accent">#3</span>
							AI/ML Data Processing & Systems
						</h3>
						<p className="text-gray-400 pl-8 border-l border-accent/20 group-hover:border-accent/40 transition-colors duration-300">
							Scalable data processing pipelines for AI training and inference.
							Built with production-ready practices and comprehensive
							monitoring.
						</p>
					</div>
				</div>
				<div className="relative group">
					<div className="absolute -inset-1 bg-gradient-to-r from-accent/20 to-transparent rounded-lg blur opacity-0 group-hover:opacity-100 transition duration-500" />
					<div className="relative">
						<h3 className="text-xl font-display font-light text-white mb-4 flex items-center gap-3">
							<span className="text-accent">#4</span>
							Custom Model Development & Optimization
						</h3>
						<p className="text-gray-400 pl-8 border-l border-accent/20 group-hover:border-accent/40 transition-colors duration-300">
							Tailored AI models designed for specific business needs. Focus on
							efficiency, maintainability, and measurable business impact.
						</p>
					</div>
				</div>
			</div>
		</div>
	);
}
