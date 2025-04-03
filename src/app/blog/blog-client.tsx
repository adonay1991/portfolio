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
		title: "Thinking Slowly in a Fast-Paced World",
		description:
			"Why deliberate thinking can be a superpower in our fast-paced world, and practical strategies for cultivating depth when everything demands speed.",
		date: "2024-01-15",
		readTime: "8 min read",
		category: "Thinking",
		tags: ["Reflection", "Deep Work", "Focus", "Decision Making"],
		slug: "thinking-slowly",
		featured: true,
		icon: (
			<svg
				className="w-6 h-6 text-accent"
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
				aria-hidden="true"
			>
				<title>Thinking Icon</title>
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					strokeWidth={1.5}
					d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
				/>
			</svg>
		),
	},
	{
		title: "Learning From Failure: My Implementation Mistakes",
		description:
			"A candid reflection on technical implementation failures I've experienced, the lessons they taught me, and how intentional failure analysis improves engineering.",
		date: "2024-01-10",
		readTime: "10 min read",
		category: "Engineering",
		tags: ["Lessons Learned", "System Design", "Resilience"],
		slug: "learning-from-failure",
		icon: (
			<svg
				className="w-6 h-6 text-accent"
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
				aria-hidden="true"
			>
				<title>Learning Icon</title>
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					strokeWidth={1.5}
					d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
				/>
			</svg>
		),
	},
	{
		title: "The Gap Between Theory and Practice in Tech",
		description:
			"Exploring the often surprising distance between theoretical models and real-world implementation challenges in technology, with strategies for bridging the divide.",
		date: "2024-01-05",
		readTime: "12 min read",
		category: "Perspective",
		tags: ["Implementation", "Theory", "Pragmatism", "Experience"],
		slug: "theory-practice-gap",
		icon: (
			<svg
				className="w-6 h-6 text-accent"
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
				aria-hidden="true"
			>
				<title>Perspective Icon</title>
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					strokeWidth={1.5}
					d="M3 15a4 4 0 004 4h9a5 5 0 10-4.9-6.07M15 8.65V3m3 4.65V3m-6 0v3"
				/>
			</svg>
		),
	},
];

export function BlogClient() {
	useConsoleArt("blog");
	const { blog } = useSiteContent();
	const [selectedCategory, setSelectedCategory] = useState(
		blog.filters.categories[0],
	);
	const [searchQuery, setSearchQuery] = useState("");

	// Filter posts based on selected category and search query
	const filteredPosts = posts.filter((post) => {
		// I've learned filtering is never as simple as it seems (after a particularly painful project)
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
								{blog.hero.heading} — From the Trenches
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