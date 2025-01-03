"use client";

import type { MDXContent } from "mdx/types";
import { motion } from "framer-motion";
import { ReadingProgress } from "./reading-progress";
import NewsletterSection from "@/components/newsletter-section";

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
						<div className="mt-16">
							<NewsletterSection />
						</div>
					</div>
				</div>
			</article>
		</main>
	);
}
