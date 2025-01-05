"use client";

import type { MDXContent } from "mdx/types";
import { motion, useScroll, useTransform } from "framer-motion";
import { ReadingProgress } from "./reading-progress";
import NewsletterSection from "@/components/newsletter-section";
import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";

interface FrontMatter {
	title: string;
	description: string;
	date: string;
	readTime: string;
	category: string;
	tags: string[];
}

interface BlogPostProps {
	content: React.ReactNode;
	frontmatter: FrontMatter;
}

function BlogHeader({ frontmatter }: { frontmatter: FrontMatter }) {
	return (
		<header className="relative">
			{/* Navigation and Category */}
			<div className="flex flex-wrap items-center justify-between gap-4 mb-12">
				<motion.div
					initial={{ opacity: 0, x: -20 }}
					animate={{ opacity: 1, x: 0 }}
					transition={{ duration: 0.6 }}
				>
					<Link
						href="/blog"
						className="inline-flex items-center gap-2 text-accent hover:text-accent-light transition-colors duration-300 group"
					>
						<ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
						<span>Back to blog</span>
					</Link>
				</motion.div>

				<motion.div
					initial={{ opacity: 0, x: 20 }}
					animate={{ opacity: 1, x: 0 }}
					transition={{ duration: 0.6 }}
				>
					<span className="inline-block bg-black/80 px-3 py-1.5 text-accent text-xs font-mono tracking-[0.3em] uppercase">
						{frontmatter.category}
					</span>
				</motion.div>
			</div>

			{/* Title and Description */}
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.6, delay: 0.2 }}
				className="mb-8"
			>
				<h1 className="text-4xl lg:text-5xl xl:text-6xl font-display font-light text-white mb-6 tracking-tight">
					{frontmatter.title}
				</h1>
				<p className="text-xl text-gray-400 max-w-3xl leading-relaxed">
					{frontmatter.description}
				</p>
			</motion.div>

			{/* Metadata and Tags */}
			<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-6 border-t border-accent/10">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6, delay: 0.3 }}
					className="flex items-center gap-6 text-gray-400"
				>
					<time className="font-mono">{frontmatter.date}</time>
					<div className="flex items-center gap-2">
						<Clock className="w-4 h-4" />
						<span>{frontmatter.readTime}</span>
					</div>
				</motion.div>

				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6, delay: 0.4 }}
					className="flex flex-wrap gap-2"
				>
					{frontmatter.tags.map((tag) => (
						<span
							key={tag}
							className="px-3 py-1 text-xs font-medium text-accent/90 font-mono rounded-full bg-accent/10 border border-accent/20 hover:bg-accent/15 hover:border-accent/30 transition-colors duration-300"
						>
							{tag}
						</span>
					))}
				</motion.div>
			</div>
		</header>
	);
}

export function BlogPost({ content, frontmatter }: BlogPostProps) {
	const { scrollY } = useScroll();
	const backgroundY = useTransform(scrollY, [0, 1000], [0, 200]);

	return (
		<main className="bg-[#0A0A0A] min-h-screen relative">
			{/* Dynamic Background */}
			<motion.div
				className="fixed inset-0 opacity-30 pointer-events-none"
				style={{ y: backgroundY }}
			>
				<div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent" />
			</motion.div>

			{/* Reading Progress */}
			<ReadingProgress />

			{/* Article Content */}
			<article className="relative">
				<div className="py-24 lg:py-32">
					<div className="container px-4 sm:px-6 lg:px-8">
						<div className="max-w-4xl mx-auto">
							<BlogHeader frontmatter={frontmatter} />

							{/* MDX Content */}
							<motion.div
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{ duration: 0.8, delay: 0.5 }}
								className="mdx-content relative mt-16"
							>
								{content}
							</motion.div>

							{/* Newsletter Section */}
							<motion.div
								initial={{ opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 0.6 }}
								className="mt-24"
							>
								<NewsletterSection />
							</motion.div>
						</div>
					</div>
				</div>
			</article>
		</main>
	);
}
