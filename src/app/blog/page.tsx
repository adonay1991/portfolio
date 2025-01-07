"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import NewsletterSection from "@/components/newsletter-section";
import { useConsoleArt } from "@/hooks/useConsoleArt";
import { useSiteContent } from "@/hooks/useSiteContent";
import type { ReactNode } from "react";

interface Post {
	title: string;
	description: string;
	date: string;
	readTime: string;
	category: string;
	tags: string[];
	slug: string;
	featured?: boolean;
	icon: ReactNode;
}

const posts: Post[] = [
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
		featured: true,
		icon: (
			<svg
				className="w-6 h-6 text-accent"
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
				aria-hidden="true"
			>
				<title>Server Icon</title>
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
				aria-hidden="true"
			>
				<title>Infrastructure Icon</title>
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
				aria-hidden="true"
			>
				<title>Document Icon</title>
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
	useConsoleArt("blog");
	const { blog } = useSiteContent();
	const [selectedCategory, setSelectedCategory] = useState(
		blog.filters.categories[0],
	);
	const [searchQuery, setSearchQuery] = useState("");

	const filteredPosts = posts.filter((post) => {
		const matchesCategory =
			selectedCategory === "All" || post.category === selectedCategory;
		const matchesSearch =
			post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
			post.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
			post.tags.some((tag) =>
				tag.toLowerCase().includes(searchQuery.toLowerCase()),
			);
		return matchesCategory && matchesSearch;
	});

	return (
		<main className="bg-[#0A0A0A] min-h-screen">
			<section className="py-16 sm:py-24">
				<div className="container px-4 sm:px-6 lg:px-8">
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ duration: 0.8 }}
						className="max-w-7xl mx-auto"
					>
						{/* Section Label */}
						<motion.div
							initial={{ opacity: 0, y: -20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.6 }}
							className="mb-16"
						>
							<span className="inline-block bg-black/80 px-3 py-1.5 text-accent text-xs font-mono tracking-[0.3em] uppercase">
								{blog.hero.title}
							</span>
						</motion.div>

						{/* Header */}
						<div className="mb-16">
							<motion.h1
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.6, delay: 0.3 }}
								className="text-4xl sm:text-5xl lg:text-6xl font-display font-light tracking-tight text-white mb-6"
							>
								{blog.hero.heading}
							</motion.h1>
							<motion.div
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.6, delay: 0.4 }}
								className="text-lg text-gray-400 max-w-2xl"
							>
								{blog.hero.description}
							</motion.div>
						</div>

						{/* Search and Filter Section */}
						<div className="mb-16">
							<motion.div
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.6, delay: 0.5 }}
								className="flex flex-col sm:flex-row gap-8 items-center bg-[#0F0F0F] rounded-lg p-6"
							>
								<div className="flex gap-6 overflow-x-auto w-full sm:w-auto">
									{blog.filters.categories.map((category: string) => (
										<button
											key={category}
											type="button"
											onClick={() => setSelectedCategory(category)}
											className={`px-3 py-1.5 text-sm font-medium transition-all duration-300 whitespace-nowrap rounded border
												${
													selectedCategory === category
														? "text-accent border-accent bg-accent/5"
														: "text-gray-400 border-transparent hover:text-gray-300 hover:border-gray-700"
												}`}
										>
											{category}
										</button>
									))}
								</div>
								<div className="relative w-full sm:w-64">
									<input
										type="text"
										placeholder={blog.filters.searchPlaceholder}
										value={searchQuery}
										onChange={(e) => setSearchQuery(e.target.value)}
										className="w-full px-4 py-2 bg-black/40 rounded border border-white/5 text-white placeholder-gray-500 focus:outline-none focus:border-accent"
									/>
									<svg
										className="absolute right-3 top-2.5 w-5 h-5 text-gray-500"
										fill="none"
										stroke="currentColor"
										viewBox="0 0 24 24"
										aria-hidden="true"
									>
										<title>Search</title>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth={1.5}
											d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
										/>
									</svg>
								</div>
							</motion.div>
						</div>

						{/* Posts Grid */}
						<AnimatePresence mode="wait">
							<motion.div
								key={selectedCategory + searchQuery}
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								exit={{ opacity: 0, y: -20 }}
								transition={{ duration: 0.5 }}
								className="grid gap-6"
							>
								{filteredPosts.map((post: Post, index: number) => (
									<PostCard key={post.slug} post={post} index={index} />
								))}
							</motion.div>
						</AnimatePresence>

						{/* Empty State */}
						{filteredPosts.length === 0 && (
							<motion.div
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								className="text-center py-20 bg-[#0F0F0F] rounded-lg"
							>
								<div className="text-gray-400 mb-4">
									{blog.filters.noResultsText}
								</div>
								<button
									onClick={() => {
										setSelectedCategory(blog.filters.categories[0]);
										setSearchQuery("");
									}}
									type="button"
									className="text-accent hover:text-accent/80"
								>
									{blog.filters.clearFiltersText}
								</button>
							</motion.div>
						)}
					</motion.div>
				</div>
			</section>
			<NewsletterSection />
		</main>
	);
}

// Post Card Component
interface PostCardProps {
	post: Post;
	index: number;
}

function PostCard({ post, index }: PostCardProps) {
	return (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
			className="group"
		>
			<Link href={`/blog/${post.slug}`}>
				<article className="relative bg-[#0F0F0F] rounded-lg transition-all duration-300 group-hover:bg-[#141414]">
					<div className="p-8">
						<div className="grid md:grid-cols-[1fr_auto] gap-8">
							<div>
								<div className="flex items-center gap-4 mb-6">
									<div className="p-2 bg-black/40 rounded">{post.icon}</div>
									<span className="px-2.5 py-1 text-xs font-medium text-accent bg-black/40 rounded font-mono">
										{post.category}
									</span>
								</div>
								<h2 className="text-xl sm:text-2xl font-display font-light text-white mb-4 group-hover:text-accent transition-colors duration-300">
									{post.title}
								</h2>
								<p className="text-gray-400 mb-6 group-hover:text-gray-300 transition-colors duration-300">
									{post.description}
								</p>
								<div className="flex flex-wrap gap-2">
									{post.tags.map((tag: string) => (
										<span
											key={tag}
											className="px-2 py-0.5 text-xs font-medium bg-black/40 text-accent/80 rounded font-mono"
										>
											{tag}
										</span>
									))}
								</div>
							</div>
							<div className="flex md:flex-col justify-between md:justify-start items-start gap-4 md:border-l border-white/5 md:pl-8">
								<time className="font-mono text-gray-500">{post.date}</time>
								<div className="flex items-center gap-2 text-gray-500">
									<svg
										className="w-4 h-4"
										fill="none"
										stroke="currentColor"
										viewBox="0 0 24 24"
										aria-hidden="true"
									>
										<title>Read time</title>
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
				</article>
			</Link>
		</motion.div>
	);
}
