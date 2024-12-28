"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import ExpertiseSection from "@/components/expertise-section";
import ProjectsSection from "@/components/projects-section";
import ContactSection from "@/components/contact-section";
import ParticlesBackground from "@/components/particles-background";

const fadeIn = {
	initial: { opacity: 0, y: 20 },
	animate: { opacity: 1, y: 0 },
	transition: { duration: 0.6 },
};

export default function Home() {
	return (
		<main>
			<section id="hero" className="relative h-[75vh] flex items-center">
				<div className="absolute inset-0">
					<ParticlesBackground />
				</div>
				<div className="relative container">
					<div className="max-w-3xl">
						<motion.span
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.6, ease: "easeOut" }}
							className="inline-block text-accent font-mono text-sm tracking-widest uppercase mb-2"
						>
							Senior Software Engineer
						</motion.span>
						<motion.h1
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
							className="font-display text-3xl md:text-4xl lg:text-5xl font-light tracking-tight text-white mb-3"
						>
							Building <span className="text-accent">intelligent systems</span>{" "}
							for the next generation
						</motion.h1>
						<motion.p
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
							className="text-base md:text-lg text-gray-400 mb-6 font-light leading-relaxed max-w-2xl"
						>
							Specializing in AI/ML, distributed systems, and cloud
							architecture. Passionate about building scalable solutions that
							drive innovation.
						</motion.p>
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
							className="flex flex-wrap gap-3"
						>
							<a
								href="#contact"
								className="inline-flex items-center px-5 py-2.5 rounded-full bg-accent text-white hover:bg-accent-dark transition-all duration-300 hover:shadow-lg hover:shadow-accent/20"
							>
								Get in touch
							</a>
							<a
								href="#projects"
								className="inline-flex items-center px-5 py-2.5 rounded-full border border-gray-700 text-white hover:border-accent hover:text-accent transition-all duration-300"
							>
								View projects
							</a>
						</motion.div>
					</div>
				</div>
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ duration: 0.8, ease: "easeOut", delay: 1 }}
					className="absolute bottom-6 left-1/2 transform -translate-x-1/2"
				>
					<div className="animate-bounce">
						<svg
							className="w-5 h-5 text-accent"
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
					</div>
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
