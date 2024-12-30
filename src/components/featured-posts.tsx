import Link from "next/link";
import { motion } from "framer-motion";

const posts = [
	{
		title: "Implementing LLMs in Production: Best Practices",
		excerpt:
			"A comprehensive guide to deploying and scaling large language models in production environments.",
		date: "2024-01-15",
		readTime: "8 min read",
		slug: "implementing-llms-in-production",
		tags: ["LLM", "MLOps", "Production"],
		icon: (
			<svg
				className="w-6 h-6 text-accent"
				fill="none"
				stroke="currentColor"
				viewBox="0 0 24 24"
				aria-label="Server icon"
				title="Server"
			>
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					strokeWidth={1.5}
					d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
				/>
			</svg>
		),
	},
	{
		title: "Computer Vision for Real-time Analytics",
		excerpt:
			"How to build scalable computer vision systems for real-time data processing and analytics.",
		date: "2024-01-10",
		readTime: "6 min read",
		slug: "computer-vision-realtime-analytics",
		tags: ["Computer Vision", "Real-time", "Analytics"],
		icon: (
			<svg
				className="w-6 h-6 text-accent"
				fill="none"
				stroke="currentColor"
				viewBox="0 0 24 24"
				aria-label="Camera icon"
				title="Camera"
			>
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					strokeWidth={1.5}
					d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
				/>
			</svg>
		),
	},
	{
		title: "Optimizing Cloud Costs for AI Workloads",
		excerpt:
			"Strategies and best practices for managing and optimizing cloud costs in AI-intensive applications.",
		date: "2024-01-05",
		readTime: "7 min read",
		slug: "optimizing-cloud-costs-ai",
		tags: ["Cloud", "Cost Optimization", "AI"],
		icon: (
			<svg
				className="w-6 h-6 text-accent"
				fill="none"
				stroke="currentColor"
				viewBox="0 0 24 24"
				aria-label="Cloud icon"
				title="Cloud"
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
];

export default function FeaturedPosts() {
	return (
		<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
			{posts.map((post, index) => (
				<motion.div
					key={post.title}
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{
						duration: 0.6,
						delay: index * 0.2,
						ease: [0.16, 1, 0.3, 1],
					}}
					className="h-full"
				>
					<Link href={`/blog/${post.slug}`} className="block h-full">
						<motion.div
							className="glass p-8 rounded-2xl hover:border-accent transition-all duration-300 group relative overflow-hidden h-full flex flex-col"
							whileHover={{
								scale: 1.02,
								transition: {
									duration: 0.3,
									ease: [0.43, 0.13, 0.23, 0.96],
								},
							}}
						>
							{/* Animated gradient background */}
							<motion.div
								className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent"
								initial={{ opacity: 0 }}
								whileHover={{ opacity: 1 }}
								transition={{ duration: 0.5 }}
							/>

							{/* Content */}
							<div className="relative z-10 flex flex-col flex-grow">
								<motion.div
									className="flex items-start justify-between mb-6"
									initial={{ opacity: 0, y: 10 }}
									whileInView={{ opacity: 1, y: 0 }}
									viewport={{ once: true }}
									transition={{
										duration: 0.5,
										delay: index * 0.2 + 0.2,
										ease: [0.16, 1, 0.3, 1],
									}}
								>
									<motion.div
										initial={{ scale: 0.8, opacity: 0 }}
										whileInView={{ scale: 1, opacity: 1 }}
										viewport={{ once: true }}
										transition={{
											duration: 0.5,
											delay: index * 0.2 + 0.3,
											ease: [0.16, 1, 0.3, 1],
										}}
									>
										{post.icon}
									</motion.div>
									<div className="flex flex-wrap gap-1.5 justify-end flex-1 ml-4">
										{post.tags.map((tag, tagIndex) => (
											<motion.span
												key={tag}
												initial={{ opacity: 0, scale: 0.8 }}
												whileInView={{ opacity: 1, scale: 1 }}
												viewport={{ once: true }}
												transition={{
													duration: 0.3,
													delay: index * 0.2 + 0.4 + tagIndex * 0.1,
													ease: [0.16, 1, 0.3, 1],
												}}
												className="text-xs font-medium text-accent/90 font-mono px-2.5 py-1 rounded-full bg-accent/10 border border-accent/20 group-hover:bg-accent/15 group-hover:border-accent/30 transition-all duration-300 whitespace-nowrap"
											>
												{tag}
											</motion.span>
										))}
									</div>
								</motion.div>

								<div className="flex-grow flex flex-col">
									<motion.h3
										initial={{ opacity: 0, y: 10 }}
										whileInView={{ opacity: 1, y: 0 }}
										viewport={{ once: true }}
										transition={{
											duration: 0.5,
											delay: index * 0.2 + 0.5,
											ease: [0.16, 1, 0.3, 1],
										}}
										className="text-xl text-white font-display mb-4 group-hover:text-accent transition-colors duration-300"
									>
										{post.title}
									</motion.h3>
									<motion.p
										initial={{ opacity: 0, y: 10 }}
										whileInView={{ opacity: 1, y: 0 }}
										viewport={{ once: true }}
										transition={{
											duration: 0.5,
											delay: index * 0.2 + 0.6,
											ease: [0.16, 1, 0.3, 1],
										}}
										className="text-gray-400 text-sm mb-6 group-hover:text-gray-300 transition-colors duration-300 flex-grow"
									>
										{post.excerpt}
									</motion.p>
									<motion.div
										initial={{ opacity: 0, y: 10 }}
										whileInView={{ opacity: 1, y: 0 }}
										viewport={{ once: true }}
										transition={{
											duration: 0.5,
											delay: index * 0.2 + 0.7,
											ease: [0.16, 1, 0.3, 1],
										}}
										className="flex items-center justify-between text-sm text-gray-500 mt-auto"
									>
										<time className="font-mono">{post.date}</time>
										<span className="flex items-center gap-2">
											<svg
												className="w-4 h-4"
												fill="none"
												stroke="currentColor"
												viewBox="0 0 24 24"
												aria-label="Clock icon"
												title="Clock"
											>
												<path
													strokeLinecap="round"
													strokeLinejoin="round"
													strokeWidth={1.5}
													d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
												/>
											</svg>
											{post.readTime}
										</span>
									</motion.div>
								</div>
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
					</Link>
				</motion.div>
			))}
		</div>
	);
}
