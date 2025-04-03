"use client";

import type { MDXContent } from "mdx/types";
import { motion, useScroll, useTransform } from "framer-motion";
import { ReadingProgress } from "./reading-progress";
import BlogNewsletterSection from "@/components/blog-newsletter-section";
import Link from "next/link";
import { ArrowLeft, Clock, Share2 } from "lucide-react";
import { useState, useEffect } from "react";
import { useSiteContent } from "@/hooks/useSiteContent";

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
	const { blog } = useSiteContent();
	const [isShareVisible, setIsShareVisible] = useState(false);

	useEffect(() => {
		const handleScroll = () => {
			const scrollPosition = window.scrollY;
			setIsShareVisible(scrollPosition > 200);
		};

		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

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
						<span>{blog.navigation.backToText}</span>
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
					<span className="relative inline-block">
						{frontmatter.title}
						<span className="absolute -bottom-2 left-0 w-full h-0.5 bg-accent/30"></span>
					</span>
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

			{/* Floating Share Button */}
			<motion.button
				initial={{ opacity: 0, scale: 0.8 }}
				animate={{
					opacity: isShareVisible ? 1 : 0,
					scale: isShareVisible ? 1 : 0.8,
					y: isShareVisible ? 0 : 20,
				}}
				className="fixed right-8 top-24 bg-accent/10 hover:bg-accent/20 border border-accent/20 hover:border-accent/30 rounded-full p-3 transition-all duration-300 z-50"
				title={blog.share.title}
				onClick={() => {
					if (navigator.share) {
						navigator.share({
							title: `${blog.share.shareData.titlePrefix}${frontmatter.title}`,
							text: `${blog.share.shareData.textPrefix}${frontmatter.description}`,
							url: window.location.href,
						});
					}
				}}
			>
				<Share2 className="w-5 h-5 text-accent" />
			</motion.button>
		</header>
	);
}

export function BlogPost({ content, frontmatter }: BlogPostProps) {
	const { scrollY } = useScroll();
	const backgroundY = useTransform(scrollY, [0, 1000], [0, 200]);
	const [readingTime, setReadingTime] = useState(0);
	const [hasReachedNewsletter, setHasReachedNewsletter] = useState(false);

	useEffect(() => {
		// Estimate total reading time
		const text = document.querySelector(".mdx-content")?.textContent || "";
		const wordsPerMinute = 200;
		const words = text.trim().split(/\s+/).length;
		setReadingTime(Math.ceil(words / wordsPerMinute));
	}, []);

	useEffect(() => {
		const newsletterSection = document.querySelector(".newsletter-section");
		if (!newsletterSection) return;

		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting && !hasReachedNewsletter) {
					setHasReachedNewsletter(true);
				}
			},
			{ threshold: 0.5 },
		);

		observer.observe(newsletterSection);
		return () => observer.disconnect();
	}, [hasReachedNewsletter]);

	return (
		<main className="bg-[#0A0A0A] min-h-screen relative">
			{/* Static Gradient Background */}
			<div className="fixed inset-0 pointer-events-none">
				<div className="absolute inset-0 bg-gradient-to-b from-accent/[0.02] via-transparent to-transparent" />
				<div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-accent/[0.03] via-transparent to-transparent opacity-70" />
			</div>

			{/* Reading Progress */}
			<ReadingProgress />

			{/* Article Content */}
			<article className="relative">
				<div className="py-24 lg:py-32">
					<div className="container px-4 sm:px-6 lg:px-8">
						<div className="max-w-4xl mx-auto">
							<BlogHeader frontmatter={frontmatter} />

							{/* MDX Content with enhanced styling */}
							<motion.div
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{ duration: 0.8, delay: 0.5 }}
								className="mdx-content relative mt-16 prose prose-invert max-w-none text-[24px] leading-relaxed
									prose-headings:font-display prose-headings:font-light
									prose-h2:text-[42px] prose-h2:mt-16 prose-h2:mb-8 prose-h2:relative prose-h2:inline-block prose-h2:after:content-[''] prose-h2:after:absolute prose-h2:after:left-0 prose-h2:after:bottom-[-5px] prose-h2:after:w-full prose-h2:after:h-[1px] prose-h2:after:bg-gradient-to-r prose-h2:after:from-accent/30 prose-h2:after:to-accent/5
									prose-h3:text-[34px] prose-h3:mt-12 prose-h3:mb-6
									prose-p:text-gray-300 prose-p:leading-relaxed prose-p:text-[26px]
									prose-a:text-accent prose-a:no-underline hover:prose-a:text-accent-light
									prose-strong:text-white prose-strong:font-medium
									prose-code:text-accent-light prose-code:bg-accent/5 prose-code:px-1 prose-code:rounded
									prose-pre:bg-[#0F0F0F] prose-pre:border prose-pre:border-accent/10 prose-pre:transition-all prose-pre:duration-300 hover:prose-pre:border-accent/20 hover:prose-pre:translate-y-[-2px] hover:prose-pre:shadow-lg hover:prose-pre:shadow-accent/5
									prose-img:rounded-lg prose-img:shadow-xl hover:prose-img:shadow-accent/10
									prose-blockquote:border-l-accent prose-blockquote:border-l-[3px] prose-blockquote:bg-accent/5 prose-blockquote:py-1 prose-blockquote:rounded-r-sm prose-blockquote:italic prose-blockquote:text-[26px]
									prose-li:marker:text-accent-light prose-li:my-1 prose-li:text-[26px]
									before:prose-h2:content-['#_'] before:prose-h2:text-accent/30 before:prose-h2:font-mono before:prose-h2:text-2xl"
							>
								{content}
							</motion.div>

							{/* Newsletter Section with enhanced visibility when reached */}
							<motion.div
								initial={{ opacity: 0, y: 20 }}
								animate={{
									opacity: hasReachedNewsletter ? 1 : 0,
									y: hasReachedNewsletter ? 0 : 20,
								}}
								transition={{ duration: 0.6 }}
								className="newsletter-section mt-24 transform"
							>
								<BlogNewsletterSection />
							</motion.div>
						</div>
					</div>
				</div>
			</article>
		</main>
	);
}
