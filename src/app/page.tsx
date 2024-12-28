"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import ExpertiseSection from "@/components/expertise-section";
import ProjectsSection from "@/components/projects-section";
import ContactSection from "@/components/contact-section";
import ParticlesBackground from "@/components/particles-background";

export default function Home() {
	const containerRef = useRef<HTMLDivElement>(null);
	const { scrollY } = useScroll();

	// Efectos de paralaje
	const titleY = useTransform(scrollY, [0, 300], [0, 100]);
	const opacityHero = useTransform(scrollY, [0, 300], [1, 0]);
	const scaleHero = useTransform(scrollY, [0, 300], [1, 0.95]);

	return (
		<main ref={containerRef}>
			<section id="hero" className="relative h-[75vh] flex items-center">
				<div className="absolute inset-0">
					<ParticlesBackground />
				</div>
				<motion.div
					className="relative container"
					style={{ y: titleY, opacity: opacityHero, scale: scaleHero }}
				>
					<div className="max-w-3xl">
						<motion.div
							initial={{ opacity: 0, x: -20 }}
							animate={{ opacity: 1, x: 0 }}
							transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
							className="inline-block text-accent font-mono text-sm tracking-widest uppercase mb-2 relative"
						>
							<span className="relative z-10">Senior Software Engineer</span>
							<motion.div
								className="absolute inset-0 bg-accent/10 -z-10"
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
							className="font-display text-3xl md:text-4xl lg:text-6xl font-light tracking-tight text-white mb-6"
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
							className="text-base md:text-lg text-gray-400 mb-8 font-light leading-relaxed max-w-2xl"
						>
							Specializing in AI/ML, distributed systems, and cloud
							architecture. Passionate about building scalable solutions that
							drive innovation.
						</motion.p>
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
							className="flex flex-wrap gap-4"
						>
							<motion.a
								href="#contact"
								className="group inline-flex items-center px-6 py-3 rounded-full bg-accent text-white hover:bg-accent-dark transition-all duration-500 hover:shadow-lg hover:shadow-accent/20 hover:translate-y-[-2px]"
								whileHover={{ scale: 1.02 }}
								whileTap={{ scale: 0.98 }}
							>
								<span>Get in touch</span>
								<motion.svg
									className="ml-2 w-4 h-4"
									initial={{ x: 0 }}
									animate={{ x: [0, 4, 0] }}
									transition={{
										duration: 1.5,
										repeat: Infinity,
										ease: "easeInOut",
									}}
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
								>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M17 8l4 4m0 0l-4 4m4-4H3"
									/>
								</motion.svg>
							</motion.a>
							<motion.a
								href="#projects"
								className="group inline-flex items-center px-6 py-3 rounded-full border border-gray-700 text-white hover:border-accent hover:text-accent transition-all duration-500 hover:translate-y-[-2px]"
								whileHover={{ scale: 1.02 }}
								whileTap={{ scale: 0.98 }}
							>
								View projects
								<motion.svg
									className="ml-2 w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity"
									initial={{ x: -10, opacity: 0 }}
									animate={{ x: 0, opacity: 1 }}
									transition={{ duration: 0.3 }}
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
								>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M9 5l7 7-7 7"
									/>
								</motion.svg>
							</motion.a>
						</motion.div>
					</div>
				</motion.div>
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 1.2 }}
					style={{ opacity: opacityHero }}
					className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2"
				>
					<motion.span
						className="text-gray-400 text-sm"
						animate={{ y: [0, 4, 0] }}
						transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
					>
						Scroll to explore
					</motion.span>
					<motion.div
						className="w-5 h-5 text-accent"
						animate={{ y: [0, 8, 0] }}
						transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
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

			<section id="expertise" className="bg-primary">
				<ExpertiseSection />
			</section>

			<section id="projects" className="bg-primary">
				<ProjectsSection />
			</section>

			<section id="contact" className="bg-primary">
				<ContactSection />
			</section>
		</main>
	);
}
