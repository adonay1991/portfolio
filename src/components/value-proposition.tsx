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
			"With experience since 2015 in AI systems, I bring comprehensive knowledge of both traditional ML frameworks and cutting-edge AI technologies.",
		icon: (
			<svg
				className="w-8 h-8 text-accent mb-6"
				fill="none"
				stroke="currentColor"
				viewBox="0 0 24 24"
				aria-label="Technical expertise icon"
				title="Technical expertise"
			>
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
		title: "Architecture & Integration",
		description:
			"Specialized in designing secure, scalable architectures that integrate seamlessly with existing enterprise systems and workflows.",
		icon: (
			<svg
				className="w-8 h-8 text-accent mb-6"
				fill="none"
				stroke="currentColor"
				viewBox="0 0 24 24"
				aria-label="Architecture integration icon"
				title="Architecture integration"
			>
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
			"Focus on building systems that excel in production environments, with emphasis on monitoring, scalability, and continuous optimization.",
		icon: (
			<svg
				className="w-8 h-8 text-accent mb-6"
				fill="none"
				stroke="currentColor"
				viewBox="0 0 24 24"
				aria-label="Production approach icon"
				title="Production approach"
			>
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
		title: "Innovation with Purpose",
		description:
			"Committed to implementing AI solutions that deliver real business value, combining technical innovation with practical application.",
		icon: (
			<svg
				className="w-8 h-8 text-accent mb-6"
				fill="none"
				stroke="currentColor"
				viewBox="0 0 24 24"
				aria-label="Innovation icon"
				title="Innovation"
			>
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
						className="glass p-8 rounded-2xl hover:border-accent transition-all duration-300 group relative overflow-hidden"
					>
						{/* Animated gradient background */}
						<motion.div
							className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent"
							initial={{ opacity: 0 }}
							whileHover={{ opacity: 1 }}
							transition={{ duration: 0.5 }}
						/>

						{/* Shine effect */}
						<motion.div
							className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"
							initial={{ x: "-100%" }}
							whileHover={{ x: "100%" }}
							transition={{
								duration: 1,
								ease: "easeInOut",
							}}
						/>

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

						{/* Decorative corner accent */}
						<div className="absolute top-0 right-0 w-16 h-16 transform translate-x-8 -translate-y-8">
							<motion.div
								className="absolute inset-0 bg-accent/10 rotate-45"
								initial={{ scale: 0 }}
								whileHover={{ scale: 1 }}
								transition={{
									duration: 0.5,
									ease: [0.16, 1, 0.3, 1],
								}}
							/>
						</div>
					</motion.div>
				))}
			</div>
		</motion.div>
	);
}
