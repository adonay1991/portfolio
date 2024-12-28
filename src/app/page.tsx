"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import ParticlesBackground from "@/components/particles-background";
import FeaturedPosts from "@/components/featured-posts";
import Testimonials from "@/components/testimonials";

export default function Home() {
	const containerRef = useRef<HTMLDivElement>(null);
	const { scrollY } = useScroll();

	const titleY = useTransform(scrollY, [0, 200], [0, 50]);
	const opacityHero = useTransform(scrollY, [0, 200], [1, 0]);
	const scaleHero = useTransform(scrollY, [0, 200], [1, 0.98]);

	return (
		<main ref={containerRef}>
			<section className="relative h-[90vh] flex items-start pt-32">
				<div className="absolute inset-0">
					<ParticlesBackground />
				</div>
				<motion.div
					className="relative container"
					style={{ y: titleY, opacity: opacityHero, scale: scaleHero }}
				>
					<div className="max-w-3xl space-y-10">
						<motion.div
							initial={{ opacity: 0, x: -20 }}
							animate={{ opacity: 1, x: 0 }}
							transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
							className="inline-block text-accent font-mono text-sm tracking-widest uppercase relative"
						>
							<span className="relative z-10 px-2 py-1">
								AI & Software Engineering Leader
							</span>
							<motion.div
								className="absolute inset-0 bg-accent/10 -z-10 rounded-md"
								initial={{ scaleX: 0 }}
								animate={{ scaleX: 1 }}
								transition={{
									duration: 0.8,
									ease: [0.16, 1, 0.3, 1],
									delay: 0.2,
								}}
							/>
						</motion.div>
						<motion.h1
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
							className="font-display text-4xl md:text-5xl lg:text-7xl font-light tracking-tight text-white"
						>
							Building{" "}
							<motion.span
								className="text-accent relative inline-block"
								whileHover={{ scale: 1.05 }}
								transition={{ duration: 0.3 }}
							>
								intelligent systems
							</motion.span>{" "}
							for the next generation
						</motion.h1>
						<motion.p
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
							className="text-lg md:text-xl text-gray-400 font-light leading-relaxed max-w-2xl"
						>
							Helping businesses leverage AI and ML to build scalable,
							innovative solutions. Specialized in multi-agent systems, RAG
							architectures, and enterprise AI solutions.
						</motion.p>
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
							className="flex flex-wrap gap-4 pt-6"
						>
							<motion.div
								whileHover={{ scale: 1.02 }}
								whileTap={{ scale: 0.98 }}
							>
								<Link
									href="/contact"
									className="group inline-flex items-center px-6 py-3 rounded-full bg-[#212427] text-white hover:bg-[#2A2F33] transition-all duration-500 hover:shadow-lg hover:shadow-black/20 hover:translate-y-[-2px]"
								>
									<span>Schedule a consultation</span>
									<motion.svg
										className="ml-2 w-4 h-4"
										initial={{ x: 0 }}
										animate={{ x: [0, 4, 0] }}
										transition={{
											duration: 1.5,
											repeat: Number.POSITIVE_INFINITY,
											ease: "easeInOut",
										}}
										viewBox="0 0 24 24"
										fill="none"
										stroke="currentColor"
										aria-hidden="true"
									>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth={2}
											d="M17 8l4 4m0 0l-4 4m4-4H3"
										/>
									</motion.svg>
								</Link>
							</motion.div>
							<motion.div
								whileHover={{ scale: 1.02 }}
								whileTap={{ scale: 0.98 }}
							>
								<Link
									href="/expertise"
									className="group inline-flex items-center px-6 py-3 rounded-full border border-gray-700 text-white hover:border-accent hover:text-accent transition-all duration-500 hover:translate-y-[-2px]"
								>
									View services
									<motion.svg
										className="ml-2 w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity"
										initial={{ x: -10, opacity: 0 }}
										animate={{ x: 0, opacity: 1 }}
										transition={{ duration: 0.3 }}
										viewBox="0 0 24 24"
										fill="none"
										stroke="currentColor"
										aria-hidden="true"
									>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth={2}
											d="M9 5l7 7-7 7"
										/>
									</motion.svg>
								</Link>
							</motion.div>
						</motion.div>
					</div>
				</motion.div>
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 1.2 }}
					style={{ opacity: opacityHero }}
					className="absolute bottom-16 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-3"
				>
					<motion.span
						className="text-gray-400 text-sm"
						animate={{ y: [0, 4, 0] }}
						transition={{
							duration: 2,
							repeat: Number.POSITIVE_INFINITY,
							ease: "easeInOut",
						}}
					>
						Discover more
					</motion.span>
					<motion.div
						className="w-5 h-5 text-accent"
						animate={{ y: [0, 8, 0] }}
						transition={{
							duration: 1.5,
							repeat: Number.POSITIVE_INFINITY,
							ease: "easeInOut",
						}}
					>
						<svg
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
							aria-hidden="true"
						>
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth={2}
								d="M19 14l-7 7m0 0l-7-7m7 7V3"
							/>
						</svg>
					</motion.div>
				</motion.div>
			</section>

			<section className="bg-[#0A0A0A] py-32 relative">
				<div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0A0A0A]/50" />
				<div className="container relative">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
						className="flex flex-col items-start space-y-4 mb-16"
					>
						<span className="text-accent font-mono text-sm tracking-widest uppercase px-2 py-1 rounded-md bg-accent/10">
							Knowledge Sharing
						</span>
						<h2 className="text-4xl md:text-5xl font-display text-white font-light">
							Latest Insights
						</h2>
					</motion.div>
					<FeaturedPosts />
				</div>
			</section>

			<section className="bg-[#0A0A0A] py-32 relative">
				<div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/50 to-transparent" />
				<div className="container relative">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
						className="flex flex-col items-start space-y-4 mb-16"
					>
						<span className="text-accent font-mono text-sm tracking-widest uppercase px-2 py-1 rounded-md bg-accent/10">
							Impact Stories
						</span>
						<h2 className="text-4xl md:text-5xl font-display text-white font-light">
							Client Success Stories
						</h2>
					</motion.div>
					<Testimonials />
				</div>
			</section>
		</main>
	);
}
