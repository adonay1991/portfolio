import { motion } from "framer-motion";

const testimonials = [
	{
		quote:
			"Working with Petru transformed our AI strategy. His expertise in LLMs helped us build a game-changing product.",
		author: "Sarah Chen",
		position: "CTO, TechVision AI",
		project: "LLM-powered Customer Service Platform",
	},
	{
		quote:
			"Exceptional understanding of both technical and business aspects. Delivered a computer vision solution that exceeded our expectations.",
		author: "Michael Rodriguez",
		position: "Head of Innovation, DataFlow",
		project: "Real-time Video Analytics System",
	},
	{
		quote:
			"His cloud architecture expertise saved us 40% in infrastructure costs while improving our ML pipeline performance.",
		author: "Emily Thompson",
		position: "VP Engineering, CloudScale",
		project: "ML Infrastructure Optimization",
	},
];

export default function Testimonials() {
	return (
		<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
			{testimonials.map((testimonial, index) => (
				<motion.div
					key={testimonial.author}
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, delay: index * 0.1 }}
					className="bg-primary rounded-xl p-6"
				>
					<svg
						className="w-8 h-8 text-accent mb-4"
						fill="currentColor"
						viewBox="0 0 24 24"
						aria-hidden="true"
					>
						<path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
					</svg>
					<blockquote className="text-gray-400 text-lg mb-6">
						"{testimonial.quote}"
					</blockquote>
					<div>
						<div className="font-medium text-white mb-1">
							{testimonial.author}
						</div>
						<div className="text-sm text-gray-500 mb-2">
							{testimonial.position}
						</div>
						<div className="text-xs text-accent font-mono">
							{testimonial.project}
						</div>
					</div>
				</motion.div>
			))}
		</div>
	);
}
