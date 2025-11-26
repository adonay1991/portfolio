import { motion } from "framer-motion";

const testimonials = [
	{
		quote:
			"Adonay transformed our research platform with his LLM expertise. His architecture not only improved accuracy by 45% but also reduced our operational costs significantly.",
		author: "David García",
		position: "Head of AI Research, BBVA",
		project: "Enterprise LLM Platform",
		metrics: "70% faster analysis time",
	},
	{
		quote:
			"His deep understanding of RAG architectures and ability to optimize for production environments was crucial. The system he built is now core to our operations.",
		author: "Ana Martínez",
		position: "CTO, Bankinter Digital",
		project: "Knowledge Management System",
		metrics: "40% improvement in accuracy",
	},
	{
		quote:
			"Adonay's expertise in MLOps and cloud architecture helped us build a robust AI infrastructure that scales effortlessly. His focus on measurable results was invaluable.",
		author: "Marc Laurent",
		position: "Tech Lead, Decathlon",
		project: "AI Infrastructure Optimization",
		metrics: "60% reduction in deployment time",
	},
];

export default function Testimonials() {
	return (
		<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
			{testimonials.map((testimonial, index) => (
				<motion.div
					key={testimonial.author}
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.5, delay: index * 0.1 }}
					className="bg-[#1A1A1A] p-8 rounded-2xl border border-gray-800 hover:border-accent/50 transition-colors group"
				>
					<div className="flex items-center gap-3 mb-6">
						<svg
							className="w-8 h-8 text-accent"
							fill="currentColor"
							viewBox="0 0 24 24"
							aria-hidden="true"
						>
							<path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
						</svg>
						<div className="flex items-center gap-2">
							<div className="h-6 w-1 bg-accent/30 rounded-full" />
							<span className="text-accent text-sm font-medium">
								{testimonial.metrics}
							</span>
						</div>
					</div>
					<blockquote className="text-gray-300 text-lg mb-6 font-light leading-relaxed group-hover:text-white transition-colors">
						"{testimonial.quote}"
					</blockquote>
					<div className="pt-6 border-t border-gray-800">
						<div className="font-medium text-white mb-1 group-hover:text-accent transition-colors">
							{testimonial.author}
						</div>
						<div className="text-sm text-gray-400 mb-2">
							{testimonial.position}
						</div>
						<div className="text-xs text-accent/90 font-mono px-2.5 py-1 rounded-full bg-accent/10 border border-accent/20 inline-block">
							{testimonial.project}
						</div>
					</div>
				</motion.div>
			))}
		</div>
	);
}
