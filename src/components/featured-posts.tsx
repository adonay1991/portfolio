import Link from "next/link";
import { motion } from "framer-motion";

const posts = [
	{
		title: "Building Production-Grade LLM Systems: A Practical Guide",
		description:
			"A detailed walkthrough of implementing LLMs in production, focusing on scalability, cost optimization, and async processing patterns.",
		date: "2024-01",
		readTime: "12 min read",
		category: "AI Architecture",
		tags: ["LLMs", "Production", "Async"],
		slug: "llm-systems-guide",
	},
	{
		title: "Scaling RAG Performance for Enterprise Knowledge Bases",
		description:
			"Best practices for implementing efficient RAG systems at scale, with emphasis on async processing and documentation-first approach.",
		date: "2023-12",
		readTime: "10 min read",
		category: "AI Systems",
		tags: ["RAG", "Vector DBs", "Performance"],
		slug: "rag-performance-guide",
	},
	{
		title: "Asynchronous AI Development: A Better Way to Build",
		description:
			"How structured async collaboration and comprehensive documentation lead to better AI implementations and happier teams.",
		date: "2023-11",
		readTime: "8 min read",
		category: "Best Practices",
		tags: ["Async", "Documentation", "Process"],
		slug: "async-ai-development",
	},
];

export default function FeaturedPosts() {
	return (
		<div className="mt-24">
			<h2 className="text-3xl lg:text-4xl font-display font-light tracking-tight text-white mb-8">
				Latest <span className="text-accent">Insights</span>
			</h2>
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
									<div className="mb-4">
										<span className="text-xs font-medium text-accent/90 font-mono px-2.5 py-1 rounded-full bg-accent/10 border border-accent/20">
											{post.category}
										</span>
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
	);
}
