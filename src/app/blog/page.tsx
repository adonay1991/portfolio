"use client";

import { motion } from "framer-motion";
import Link from "next/link";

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

export default function BlogPage() {
	return (
		<main className="bg-[#0A0A0A] min-h-screen">
			<section className="py-24">
				<div className="container">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6 }}
						className="max-w-5xl mx-auto"
					>
						{/* Header */}
						<div className="mb-16">
							<motion.h1
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.6, delay: 0.2 }}
								className="text-5xl lg:text-6xl font-display font-light tracking-tight text-white mb-6"
							>
								AI Implementation Insights
							</motion.h1>
							<motion.div
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.6, delay: 0.3 }}
								className="text-lg text-gray-400 max-w-3xl"
							>
								Deep dives into AI architecture, implementation patterns, and
								practical solutions for enterprise environments. Regular updates
								on LLMs, RAG systems, and production AI.
							</motion.div>
						</div>

						{/* Posts Grid */}
						<div className="grid gap-8">
							{posts.map((post, index) => (
								<motion.div
									key={post.title}
									initial={{ opacity: 0, y: 20 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{
										duration: 0.6,
										delay: 0.4 + index * 0.1,
									}}
								>
									<Link href={`/blog/${post.slug}`}>
										<div className="glass p-8 rounded-2xl border border-transparent hover:border-accent/30 transition-all duration-300 group">
											<div className="grid md:grid-cols-4 gap-8">
												{/* Post Info */}
												<div className="md:col-span-3">
													<div className="flex items-center gap-4 mb-4">
														{post.icon}
														<span className="text-xs font-medium text-accent/90 font-mono px-2.5 py-1 rounded-full bg-accent/10 border border-accent/20">
															{post.category}
														</span>
													</div>
													<h2 className="text-2xl font-display font-light text-white mb-4 group-hover:text-accent transition-colors duration-300">
														{post.title}
													</h2>
													<p className="text-gray-400 mb-6 group-hover:text-gray-300 transition-colors duration-300">
														{post.description}
													</p>
													<div className="flex flex-wrap gap-2">
														{post.tags.map((tag) => (
															<span
																key={tag}
																className="text-xs font-medium text-accent/90 font-mono px-2.5 py-1 rounded-full bg-accent/10 border border-accent/20"
															>
																{tag}
															</span>
														))}
													</div>
												</div>

												{/* Post Metadata */}
												<div className="flex md:flex-col justify-between md:justify-start items-start gap-4 md:border-l border-accent/20 md:pl-8">
													<time className="font-mono text-gray-500">
														{post.date}
													</time>
													<div className="flex items-center gap-2 text-gray-500">
														<svg
															className="w-4 h-4"
															fill="none"
															stroke="currentColor"
															viewBox="0 0 24 24"
														>
															<path
																strokeLinecap="round"
																strokeLinejoin="round"
																strokeWidth={1.5}
																d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
															/>
														</svg>
														<span className="text-sm">{post.readTime}</span>
													</div>
												</div>
											</div>
										</div>
									</Link>
								</motion.div>
							))}
						</div>

						{/* Newsletter CTA */}
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.6, delay: 0.8 }}
							className="glass p-8 rounded-2xl text-center mt-16"
						>
							<h2 className="text-2xl font-display font-light text-white mb-4">
								Stay Updated with AI Insights
							</h2>
							<p className="text-gray-400 mb-8">
								Subscribe to receive monthly updates on AI implementation
								strategies and best practices.
							</p>
							<div className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
								<input
									type="email"
									placeholder="your@email.com"
									className="flex-1 px-4 py-3 bg-white/5 border border-accent/20 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:border-accent/40 focus:ring-1 focus:ring-accent/40"
								/>
								<button className="px-6 py-3 bg-accent text-black font-medium rounded-lg hover:bg-accent/90 transition-colors duration-300">
									Subscribe
								</button>
							</div>
						</motion.div>
					</motion.div>
				</div>
			</section>
		</main>
	);
}
