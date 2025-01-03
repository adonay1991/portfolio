"use client";

import type { MDXContent } from "mdx/types";
import { motion } from "framer-motion";
import { ReadingProgress } from "./reading-progress";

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
		<header className="mb-12">
			<motion.h1
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5 }}
				className="text-5xl font-display font-light text-white mb-6"
			>
				{frontmatter.title}
			</motion.h1>
			<motion.div
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{ duration: 0.5, delay: 0.2 }}
				className="flex flex-wrap gap-4 text-sm text-gray-400"
			>
				<time dateTime={frontmatter.date}>
					{new Date(frontmatter.date).toLocaleDateString("en-US", {
						year: "numeric",
						month: "long",
						day: "numeric",
					})}
				</time>
				<span>·</span>
				<span>{frontmatter.readTime}</span>
				<span>·</span>
				<span className="text-accent">{frontmatter.category}</span>
			</motion.div>
			<motion.div
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{ duration: 0.5, delay: 0.4 }}
				className="mt-4 flex flex-wrap gap-2"
			>
				{frontmatter.tags.map((tag) => (
					<span
						key={tag}
						className="px-3 py-1 rounded-full bg-accent/10 text-accent text-sm"
					>
						{tag}
					</span>
				))}
			</motion.div>
		</header>
	);
}

function NewsletterCTA() {
	return (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			whileInView={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.5 }}
			viewport={{ once: true }}
			className="mt-16 p-8 rounded-2xl bg-gradient-to-br from-accent/20 to-accent/5 border border-accent/20"
		>
			<h3 className="text-2xl font-display font-light text-white mb-4">
				Stay Updated with AI Implementation Insights
			</h3>
			<p className="text-gray-400 mb-6">
				Join our newsletter for exclusive insights on AI architecture,
				implementation strategies, and best practices. No spam, just valuable
				content delivered straight to your inbox.
			</p>
			<form className="flex gap-4">
				<input
					type="email"
					placeholder="Enter your email"
					className="flex-1 px-4 py-2 rounded-lg bg-black/50 border border-accent/20 text-white placeholder-gray-500 focus:outline-none focus:border-accent/40"
					required
				/>
				<button
					type="submit"
					className="px-6 py-2 rounded-lg bg-accent text-black font-medium hover:bg-accent/90 transition-colors duration-200"
				>
					Subscribe
				</button>
			</form>
		</motion.div>
	);
}

export function BlogPost({ content, frontmatter }: BlogPostProps) {
	return (
		<main className="bg-[#0A0A0A] min-h-screen relative">
			<ReadingProgress />
			<article className="py-24">
				<div className="container">
					<div className="max-w-4xl mx-auto">
						<BlogHeader frontmatter={frontmatter} />
						<motion.div
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							transition={{ duration: 0.5, delay: 0.6 }}
							className="mdx-content"
						>
							{content}
						</motion.div>
						<NewsletterCTA />
					</div>
				</div>
			</article>
		</main>
	);
}
