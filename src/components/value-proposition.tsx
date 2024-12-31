import { motion } from "framer-motion";

const fadeInUp = {
	initial: { opacity: 0, y: 20 },
	animate: { opacity: 1, y: 0 },
	transition: { duration: 0.6 },
};

const valueProps = [
	{
		title: "Deep Technical Expertise",
		description:
			"With 18+ years of experience in software engineering and enterprise systems, I've collaborated with industry leaders like Google, BBVA, and Santander on transformative projects.",
		icon: (
			<svg
				className="w-8 h-8 text-accent mb-6"
				fill="none"
				stroke="currentColor"
				viewBox="0 0 24 24"
				aria-label="Technical expertise icon"
			>
				<title>Technical expertise</title>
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
		title: "Enterprise Solutions",
		description:
			"Proven track record of designing and implementing secure, scalable AI architectures for major enterprises across financial and retail sectors.",
		icon: (
			<svg
				className="w-8 h-8 text-accent mb-6"
				fill="none"
				stroke="currentColor"
				viewBox="0 0 24 24"
				aria-label="Architecture integration icon"
			>
				<title>Architecture integration</title>
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					strokeWidth={1.5}
					d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
				/>
			</svg>
		),
	},
	{
		title: "Production-First Approach",
		description:
			"Focus on building systems that excel in production environments, with proven success in processing over 100k daily requests with 99.99% uptime.",
		icon: (
			<svg
				className="w-8 h-8 text-accent mb-6"
				fill="none"
				stroke="currentColor"
				viewBox="0 0 24 24"
				aria-label="Production approach icon"
			>
				<title>Production approach</title>
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					strokeWidth={1.5}
					d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
				/>
			</svg>
		),
	},
	{
		title: "Innovation with Impact",
		description:
			"Delivering measurable results through AI innovation, including 65% cost reduction in inference and 40% improvement in RAG accuracy.",
		icon: (
			<svg
				className="w-8 h-8 text-accent mb-6"
				fill="none"
				stroke="currentColor"
				viewBox="0 0 24 24"
				aria-label="Innovation icon"
			>
				<title>Innovation</title>
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					strokeWidth={1.5}
					d="M13 10V3L4 14h7v7l9-11h-7z"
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
