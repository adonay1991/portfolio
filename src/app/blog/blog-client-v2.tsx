"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import NewsletterSection from "@/components/newsletter-section";
import { useConsoleArt } from "@/hooks/useConsoleArt";
import { useSiteContent } from "@/hooks/useSiteContent";
import { Clock, Calendar, ArrowUpRight, TrendingUp, BookOpen } from "lucide-react";

interface Post {
	title: string;
	description: string;
	date: string;
	readTime: string;
	category: string;
	tags: string[];
	slug: string;
	featured?: boolean;
	trending?: boolean;
}

const posts: Post[] = [
	{
		title: "Thinking Slowly in a Fast-Paced World",
		description: "Why deliberate thinking can be a superpower in our fast-paced world, and practical strategies for cultivating depth when everything demands speed.",
		date: "2024-01-15",
		readTime: "8 min",
		category: "Thinking",
		tags: ["Reflection", "Deep Work"],
		slug: "thinking-slowly",
		featured: true,
		trending: true,
	},
	{
		title: "Learning From Failure: My Implementation Mistakes",
		description: "A candid reflection on technical implementation failures I've experienced, the lessons they taught me, and how intentional failure analysis improves engineering.",
		date: "2024-01-10",
		readTime: "10 min",
		category: "Engineering",
		tags: ["Lessons Learned", "System Design"],
		slug: "learning-from-failure",
		trending: true,
	},
	{
		title: "The Gap Between Theory and Practice in Tech",
		description: "Exploring the often surprising distance between theoretical models and real-world implementation challenges in technology.",
		date: "2024-01-05",
		readTime: "12 min",
		category: "Perspective",
		tags: ["Implementation", "Pragmatism"],
		slug: "theory-practice-gap",
	},
];

export function BlogClientV2() {
	useConsoleArt("blog");
	const { blog } = useSiteContent();
	const [selectedCategory, setSelectedCategory] = useState("All");
	const [hoveredPost, setHoveredPost] = useState<string | null>(null);

	const categories = ["All", "Thinking", "Engineering", "Perspective"];
	const featuredPost = posts.find(p => p.featured);
	const regularPosts = posts.filter(p => !p.featured);

	const filteredPosts = selectedCategory === "All" 
		? regularPosts 
		: regularPosts.filter(p => p.category === selectedCategory);

	return (
		<main className="min-h-screen bg-transparent">
			{/* Hero Section - Cleaner */}
			<section className="border-b border-white/5">
				<div className="container px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6 }}
						className="max-w-4xl"
					>
						<h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-light text-white mb-4">
							Technical Insights
						</h1>
						<p className="text-lg text-gray-400">
							Real experiences from building AI systems in production
						</p>
					</motion.div>
				</div>
			</section>

			{/* Main Content */}
			<section className="py-12 sm:py-16">
				<div className="container px-4 sm:px-6 lg:px-8">
					{/* Category Filter - Minimal */}
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ duration: 0.6, delay: 0.2 }}
						className="flex gap-6 mb-12 pb-8 border-b border-white/5 overflow-x-auto"
					>
						{categories.map((category) => (
							<button
								key={category}
								onClick={() => setSelectedCategory(category)}
								className={`text-sm font-medium transition-all duration-300 pb-2 whitespace-nowrap ${
									selectedCategory === category
										? "text-white border-b-2 border-accent"
										: "text-gray-500 hover:text-gray-300"
								}`}
							>
								{category}
							</button>
						))}
					</motion.div>

					{/* Featured Post - Only show in "All" view */}
					{selectedCategory === "All" && featuredPost && (
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.6, delay: 0.3 }}
							className="mb-16"
						>
							<Link href={`/blog/${featuredPost.slug}`}>
								<article 
									className="group relative"
									onMouseEnter={() => setHoveredPost(featuredPost.slug)}
									onMouseLeave={() => setHoveredPost(null)}
								>
									{/* Large Featured Card */}
									<div className="bg-gradient-to-br from-black/40 to-black/20 backdrop-blur-sm border border-white/5 rounded-2xl overflow-hidden transition-all duration-500 hover:border-accent/20">
										{/* Visual Header */}
										<div className="h-64 sm:h-80 bg-gradient-to-br from-accent/10 via-transparent to-transparent relative">
											<div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,_var(--tw-gradient-stops))] from-accent/5 via-transparent to-transparent" />
											
											{/* Category & Trending Badge */}
											<div className="absolute top-6 left-6 flex items-center gap-3">
												<span className="px-3 py-1.5 text-xs font-medium text-accent bg-black/60 backdrop-blur-sm rounded-full border border-accent/20">
													{featuredPost.category}
												</span>
												{featuredPost.trending && (
													<span className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-accent/20 backdrop-blur-sm rounded-full border border-accent/30">
														<TrendingUp className="w-3 h-3" />
														Trending
													</span>
												)}
											</div>

											{/* Read Time */}
											<div className="absolute bottom-6 right-6 flex items-center gap-2 text-white/60 text-sm">
												<Clock className="w-4 h-4" />
												<span>{featuredPost.readTime}</span>
											</div>
										</div>

										{/* Content */}
										<div className="p-8 sm:p-10">
											<h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-light text-white mb-4 group-hover:text-accent transition-colors duration-300">
												{featuredPost.title}
											</h2>
											<p className="text-gray-400 text-lg mb-6 line-clamp-2">
												{featuredPost.description}
											</p>
											
											{/* Footer */}
											<div className="flex items-center justify-between">
												<div className="flex items-center gap-4 text-sm text-gray-500">
													<div className="flex items-center gap-1.5">
														<Calendar className="w-4 h-4" />
														<time>{featuredPost.date}</time>
													</div>
												</div>
												
												<motion.div
													animate={{ x: hoveredPost === featuredPost.slug ? 5 : 0 }}
													className="flex items-center gap-2 text-accent"
												>
													<span className="text-sm font-medium">Read article</span>
													<ArrowUpRight className="w-4 h-4" />
												</motion.div>
											</div>
										</div>
									</div>
								</article>
							</Link>
						</motion.div>
					)}

					{/* Regular Posts Grid */}
					<AnimatePresence mode="wait">
						<motion.div
							key={selectedCategory}
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
							transition={{ duration: 0.5 }}
							className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
						>
							{filteredPosts.map((post, index) => (
								<motion.article
									key={post.slug}
									initial={{ opacity: 0, y: 20 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ duration: 0.5, delay: index * 0.1 }}
									className="group"
								>
									<Link href={`/blog/${post.slug}`}>
										<div className="h-full bg-black/20 border border-white/5 rounded-xl p-6 transition-all duration-300 hover:bg-black/30 hover:border-accent/20 hover:transform hover:-translate-y-1">
											{/* Header */}
											<div className="flex items-center justify-between mb-4">
												<span className="text-xs font-medium text-accent/70 uppercase tracking-wider">
													{post.category}
												</span>
												{post.trending && (
													<TrendingUp className="w-4 h-4 text-accent/50" />
												)}
											</div>

											{/* Title */}
											<h3 className="text-lg font-display font-light text-white mb-3 line-clamp-2 group-hover:text-accent transition-colors duration-300">
												{post.title}
											</h3>

											{/* Description */}
											<p className="text-sm text-gray-400 mb-4 line-clamp-3">
												{post.description}
											</p>

											{/* Footer */}
											<div className="flex items-center justify-between text-xs text-gray-500">
												<time>{post.date}</time>
												<div className="flex items-center gap-1">
													<BookOpen className="w-3 h-3" />
													<span>{post.readTime}</span>
												</div>
											</div>
										</div>
									</Link>
								</motion.article>
							))}
						</motion.div>
					</AnimatePresence>

					{/* Empty State */}
					{filteredPosts.length === 0 && (
						<motion.div
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							className="text-center py-20"
						>
							<p className="text-gray-500 mb-4">No articles in this category yet</p>
							<button
								onClick={() => setSelectedCategory("All")}
								className="text-accent hover:text-accent-light transition-colors"
							>
								View all articles
							</button>
						</motion.div>
					)}

					{/* Load More (Future) */}
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ delay: 0.6 }}
						className="text-center mt-16"
					>
						<p className="text-gray-500 text-sm">
							More articles coming soon
						</p>
					</motion.div>
				</div>
			</section>

			<NewsletterSection />
		</main>
	);
}