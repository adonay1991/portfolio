"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useSiteContent } from "@/hooks/useSiteContent";

interface PostMetadata {
	title: string;
	description: string;
	date: string;
	readTime: string;
	category: string;
	tags: string[];
}

interface BlogHeaderProps {
	metadata: PostMetadata;
}

export default function BlogHeader({ metadata }: BlogHeaderProps) {
	const { blog } = useSiteContent();
	return (
		<header className="mb-16">
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.6, delay: 0.2 }}
				className="flex items-center gap-4 mb-6"
			>
				<Link
					href="/blog"
					className="text-accent hover:text-white transition-colors duration-300 flex items-center gap-2"
				>
					<svg
						className="w-4 h-4"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
						aria-label={blog.navigation.backAriaLabel}
					>
						<title>{blog.navigation.backToText}</title>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth={2}
							d="M7 16l-4-4m0 0l4-4m-4 4h18"
						/>
					</svg>
					<span>{blog.navigation.backToText}</span>
				</Link>
				<span className="text-xs font-medium text-accent/90 font-mono px-2.5 py-1 rounded-full bg-accent/10 border border-accent/20">
					{metadata.category}
				</span>
			</motion.div>

			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.6, delay: 0.3 }}
				className="mb-6"
			>
				<h1 className="text-4xl lg:text-5xl font-display font-light text-white mb-4">
					{metadata.title}
				</h1>
				<p className="text-lg text-gray-400">{metadata.description}</p>
			</motion.div>

			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.6, delay: 0.4 }}
				className="flex flex-wrap items-center gap-6 text-gray-400"
			>
				<time className="font-mono">{metadata.date}</time>
				<div className="flex items-center gap-2">
					<svg
						className="w-4 h-4"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
						aria-label={blog.navigation.readTimeAriaLabel}
					>
						<title>{blog.navigation.readTimeAriaLabel}</title>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth={1.5}
							d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
						/>
					</svg>
					<span>{metadata.readTime}</span>
				</div>
				<div className="flex flex-wrap gap-2">
					{metadata.tags.map((tag) => (
						<span
							key={tag}
							className="text-xs font-medium text-accent/90 font-mono px-2.5 py-1 rounded-full bg-accent/10 border border-accent/20"
						>
							{tag}
						</span>
					))}
				</div>
			</motion.div>
		</header>
	);
}
