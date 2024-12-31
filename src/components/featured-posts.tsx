import Link from "next/link";
import { motion } from "framer-motion";

const posts = [
	{
		title:
			"Building Production-Grade LLM Systems: Architecture & Best Practices",
		description:
			"A comprehensive guide to architecting robust LLM systems that scale, from RAG implementation to performance optimization and cost management.",
		date: "2024-01-15",
		readTime: "12 min read",
		category: "AI Architecture",
		tags: ["LLM", "Architecture", "RAG", "Production"],
		slug: "llm-systems-guide",
		icon: (
			<svg
				className="w-6 h-6 text-accent"
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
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
		title: "Scaling AI Infrastructure: From PoC to Enterprise",
		description:
			"Learn how to build scalable AI infrastructure that supports rapid experimentation while maintaining production-grade reliability and security.",
		date: "2024-01-10",
		readTime: "10 min read",
		category: "MLOps",
		tags: ["MLOps", "Infrastructure", "Cloud"],
		slug: "ai-infrastructure-guide",
		icon: (
			<svg
				className="w-6 h-6 text-accent"
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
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
		title: "Advanced RAG Patterns for Enterprise Knowledge Systems",
		description:
			"Deep dive into advanced RAG architectures, hybrid retrieval strategies, and optimization techniques for building enterprise knowledge systems.",
		date: "2024-01-05",
		readTime: "15 min read",
		category: "Knowledge Systems",
		tags: ["RAG", "Knowledge Systems", "Vector DBs"],
		slug: "advanced-rag-patterns",
		icon: (
			<svg
				className="w-6 h-6 text-accent"
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
			>
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					strokeWidth={1.5}
					d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
				/>
			</svg>
		),
	},
];

export default function FeaturedPosts() {
	return (
		<section className="py-24 bg-[#0A0A0A] relative">
			<div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0A0A0A]/50" />
			<div className="container relative">
				<div className="flex flex-col items-start space-y-4 mb-16">
					<span className="text-accent font-mono text-sm tracking-widest uppercase px-2 py-1 rounded-md bg-accent/10">
						Knowledge Sharing
					</span>
					<h2 className="text-4xl lg:text-5xl font-display text-white font-light">
						Latest Insights
					</h2>
					<p className="text-gray-400 text-lg max-w-2xl">
						Deep dives into AI implementation, architecture patterns, and
						practical solutions for enterprise environments.
					</p>
				</div>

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
									className="glass p-8 rounded-2xl border border-transparent hover:border-accent/30 transition-all duration-300 group relative h-full flex flex-col"
									whileHover={{
										scale: 1.02,
										transition: {
											duration: 0.3,
											ease: [0.43, 0.13, 0.23, 0.96],
										},
									}}
								>
									{/* Animated gradient background */}
									<motion.div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-accent/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-all duration-500" />

									{/* Subtle corner glow */}
									<div className="absolute -top-[1px] -right-[1px] w-8 h-8 bg-gradient-to-br from-accent/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 rounded-tr-2xl" />

									{/* Content */}
									<div className="relative z-10 flex flex-col flex-grow">
										<div className="flex items-start justify-between mb-6">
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
												<span className="text-xs font-medium text-accent/90 font-mono px-2.5 py-1 rounded-full bg-accent/10 border border-accent/20">
													{post.category}
												</span>
											</div>
										</div>

										<div className="flex-grow flex flex-col">
											<h3 className="text-xl text-white font-display mb-4 group-hover:text-accent transition-colors duration-300">
												{post.title}
											</h3>
											<p className="text-gray-400 text-sm mb-6 group-hover:text-gray-300 transition-colors duration-300 flex-grow">
												{post.description}
											</p>
											<div className="flex flex-wrap gap-1.5 mb-4">
												{post.tags.map((tag) => (
													<span
														key={tag}
														className="text-xs font-medium text-accent/90 font-mono px-2.5 py-1 rounded-full bg-accent/10 border border-accent/20 group-hover:bg-accent/15 group-hover:border-accent/30 transition-all duration-300 whitespace-nowrap"
													>
														{tag}
													</span>
												))}
											</div>
											<div className="flex items-center justify-between text-sm text-gray-500 mt-auto">
												<time className="font-mono">{post.date}</time>
												<span className="flex items-center gap-2">
													<svg
														className="w-4 h-4"
														fill="none"
														stroke="currentColor"
														viewBox="0 0 24 24"
														aria-label="Read time"
													>
														<title>Read time</title>
														<path
															strokeLinecap="round"
															strokeLinejoin="round"
															strokeWidth={1.5}
															d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
														/>
													</svg>
													{post.readTime}
												</span>
											</div>
										</div>
									</div>
								</motion.div>
							</Link>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}
