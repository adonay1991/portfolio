import { motion } from "framer-motion";

const fadeInUp = {
	initial: { opacity: 0, y: 20 },
	animate: { opacity: 1, y: 0 },
	transition: { duration: 0.6 },
};

const valueProps = [
	{
		title: "Structured Collaboration",
		description:
			"Dedicated development blocks with clear async communication. Reserved consultation hours and comprehensive documentation ensure efficient progress tracking and decision-making.",
		icon: (
			<svg
				className="w-8 h-8 text-accent mb-6"
				fill="none"
				stroke="currentColor"
				viewBox="0 0 24 24"
				aria-label="Collaboration icon"
			>
				<title>Collaboration</title>
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					strokeWidth={1.5}
					d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
				/>
			</svg>
		),
	},
	{
		title: "AI Implementation Focus",
		description:
			"Specialized in practical AI solutions that deliver real value. From LLMs to ML systems, I help organizations implement AI effectively within their capabilities.",
		icon: (
			<svg
				className="w-8 h-8 text-accent mb-6"
				fill="none"
				stroke="currentColor"
				viewBox="0 0 24 24"
				aria-label="AI focus icon"
			>
				<title>AI focus</title>
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					strokeWidth={1.5}
					d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"
				/>
			</svg>
		),
	},
	{
		title: "Clear Documentation",
		description:
			"Every decision, implementation step, and technical detail is thoroughly documented. This ensures smooth knowledge transfer and enables effective async collaboration.",
		icon: (
			<svg
				className="w-8 h-8 text-accent mb-6"
				fill="none"
				stroke="currentColor"
				viewBox="0 0 24 24"
				aria-label="Documentation icon"
			>
				<title>Documentation</title>
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					strokeWidth={1.5}
					d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
				/>
			</svg>
		),
	},
	{
		title: "Measurable Progress",
		description:
			"Weekly progress reports and clear milestone tracking ensure you always know the status and impact of your AI implementation, with metrics that matter to your business.",
		icon: (
			<svg
				className="w-8 h-8 text-accent mb-6"
				fill="none"
				stroke="currentColor"
				viewBox="0 0 24 24"
				aria-label="Progress icon"
			>
				<title>Progress</title>
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					strokeWidth={1.5}
					d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
				/>
			</svg>
		),
	},
];

export default function ValueProposition() {
	return (
		<motion.div variants={fadeInUp} className="mt-32">
			<h2 className="text-4xl lg:text-5xl font-display font-light tracking-tight text-white mb-12">
				Why Work With Me?
			</h2>
			<div className="grid sm:grid-cols-2 gap-8">
				{valueProps.map((item, index) => (
					<motion.div
						key={item.title}
						variants={fadeInUp}
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{
							duration: 0.6,
							delay: index * 0.2,
							ease: [0.16, 1, 0.3, 1],
						}}
						whileHover={{
							scale: 1.02,
							transition: {
								duration: 0.3,
								ease: [0.43, 0.13, 0.23, 0.96],
							},
						}}
						className="glass p-8 rounded-2xl border border-transparent hover:border-accent/30 transition-all duration-300 group relative overflow-hidden"
					>
						{/* Animated gradient background */}
						<motion.div className="absolute inset-0 bg-gradient-to-tl from-accent/15 via-accent/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-all duration-500" />

						{/* Subtle corner glow - top left for distinction */}
						<div className="absolute -top-[1px] -left-[1px] w-8 h-8 bg-gradient-to-br from-accent/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 rounded-tl-2xl" />

						{/* Content */}
						<div className="relative z-10">
							<motion.div
								initial={{ scale: 0.8, opacity: 0 }}
								whileInView={{ scale: 1, opacity: 1 }}
								viewport={{ once: true }}
								transition={{
									duration: 0.5,
									delay: index * 0.2 + 0.2,
									ease: [0.16, 1, 0.3, 1],
								}}
								className="group-hover:scale-110 transition-transform duration-500"
							>
								{item.icon}
							</motion.div>
							<motion.h3
								initial={{ opacity: 0, y: 10 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{
									duration: 0.5,
									delay: index * 0.2 + 0.3,
									ease: [0.16, 1, 0.3, 1],
								}}
								className="text-2xl font-display font-light text-white mb-4 group-hover:text-accent transition-colors duration-300"
							>
								{item.title}
							</motion.h3>
							<motion.p
								initial={{ opacity: 0, y: 10 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{
									duration: 0.5,
									delay: index * 0.2 + 0.4,
									ease: [0.16, 1, 0.3, 1],
								}}
								className="text-gray-400 font-light leading-relaxed group-hover:text-gray-300 transition-colors duration-300"
							>
								{item.description}
							</motion.p>
						</div>
					</motion.div>
				))}
			</div>
		</motion.div>
	);
}
