"use client";

import { motion, useScroll } from "framer-motion";
import DynamicBackground from "@/components/ui/dynamic-background";
import { useConsoleArt } from "@/hooks/useConsoleArt";
import { useAboutContent } from "@/hooks/useSiteContent";

export function AboutClient() {
	const { scrollY } = useScroll();
	const content = useAboutContent();
	useConsoleArt("about");

	// Timeline data - created from the content but organized chronologically
	const timelineItems = [
		{
			year: "1997",
			title: "The Real Beginning: Geocities Era",
			description: "My first exposure to web development was creating raw HTML sites hosted on Geocities. Learning CSS back when styling was a brand new concept on the web.",
			icon: (
				<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
					<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
				</svg>
			)
		},
		{
			year: "2006-2012",
			title: "Freelance Full-Stack Developer",
			description: "Navigated the pre-Node.js era with PHP backends (Symfony 1.x, CakePHP) and early JavaScript libraries (jQuery, MooTools, Script.aculo.us). Built numerous WordPress, Joomla, and e-commerce sites with Prestashop and Magento. Used 960.gs grid system before responsive design was a thing.",
			icon: (
				<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
					<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
				</svg>
			)
		},
		{
			year: "2012-2015",
			title: "Enterprise Software Architecture",
			description: "Transitioned to building larger distributed systems and microservices. Worked with Java Spring, ASP.NET, and early versions of Node.js across banking and telecommunications sectors.",
			icon: (
				<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
					<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
				</svg>
			)
		},
		{
			year: "2015",
			title: "AI Journey Begins: The TensorFlow Struggle",
			description: "First encounter with TensorFlow when documentation was sparse and examples rarely worked. My first ML project was an image classifier so bad it confused cats with toasters—but I was completely hooked despite the frustration.",
			icon: (
				<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
					<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
				</svg>
			)
		},
		{
			year: "2018",
			title: "NLP & Transformers Revolution",
			description: "When BERT appeared, I spent three weeks locked at home trying to understand transformers. Gradually moved from simple sentiment analysis to building NLP systems that actually solved real business problems and didn't just look good in demos.",
			icon: (
				<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
					<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
				</svg>
			)
		},
		{
			year: "2020",
			title: "Enterprise AI Integration Challenges",
			description: "Learned the hard way how to integrate AI into enterprise environments with legacy systems and strict security constraints. My first production AI failure (a system that started hallucinating financial data during a demo) taught me more than any success ever could.",
			icon: (
				<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
					<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
				</svg>
			)
		},
		{
			year: "2022",
			title: "LLM & RAG System Implementation",
			description: "Built retrieval systems processing over 1.2M documents with 93.7% accuracy after three failed attempts. The key breakthrough came at 2AM: a caching scheme and chunking strategy that turned hour-long queries into second-long responses.",
			icon: (
				<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
					<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
				</svg>
			)
		},
		{
			year: "2023",
			title: "Multi-Agent Architecture Expertise",
			description: "Implemented autonomous agent systems reducing contract processing time by 62% at an insurance company. Rebuilt a security monitoring system over a weekend after the original system missed critical alerts, now handling 12,400+ events daily.",
			icon: (
				<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
					<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
				</svg>
			)
		},
		{
			year: "Present",
			title: "AI Systems That Actually Work",
			description: "Building systems that combine RAG with multi-agent reasoning, focused on architectures that survive contact with reality. After years of mistakes, I've finally figured out what separates demos from production-ready AI: obsessive monitoring, reliable fallbacks, and documentation that actually helps at 3AM.",
			icon: (
				<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
					<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
				</svg>
			)
		}
	];

	return (
		<main className="bg-[#0A0A0A] min-h-screen relative overflow-hidden">
			{/* Dynamic Background */}
			<DynamicBackground className="opacity-30" />

			<section className="py-24 relative">
				<div className="container">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6 }}
						className="max-w-5xl mx-auto"
					>
						{/* Enhanced Header */}
						<div className="mb-16 relative">
							<motion.div
								className="absolute -left-4 top-0 w-1 h-16 bg-accent/30"
								initial={{ scaleY: 0 }}
								animate={{ scaleY: 1 }}
								transition={{ duration: 0.8, delay: 0.2 }}
							/>
							<motion.h1
								initial={{ opacity: 0, x: -20 }}
								animate={{ opacity: 1, x: 0 }}
								transition={{ duration: 0.6, delay: 0.2 }}
								className="text-5xl lg:text-6xl font-display font-light tracking-tight text-white mb-6"
							>
								About{" "}
								<span className="text-accent relative">
									Me
									<motion.span
										className="absolute -bottom-2 left-0 w-full h-[1px] bg-accent"
										initial={{ scaleX: 0 }}
										animate={{ scaleX: 1 }}
										transition={{ duration: 0.8, delay: 0.6 }}
									/>
								</span>
							</motion.h1>
							<motion.div
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.6, delay: 0.3 }}
								className="flex items-center gap-4 text-gray-400"
							>
								<span className="text-lg">{content.hero.subtitle}</span>
							</motion.div>
						</div>

						{/* Personal intro section */}
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.6 }}
							className="glass p-8 rounded-2xl border border-transparent hover:border-accent/30 transition-all duration-300 relative group mb-16"
						>
							<div className="absolute inset-0 bg-gradient-to-r from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
							
							<div className="relative">
								<p className="text-xl text-gray-300 mb-6 leading-relaxed">
									I'm Petru, and I've been coding for 18 years. My journey began with basic HTML on Geocities in 1997, evolved through the jQuery era of the 2000s, and eventually led me to AI in 2015. Through both spectacular successes and humbling failures, I've learned what it takes to build systems that actually work in production environments.
								</p>
								<p className="text-xl text-gray-300 leading-relaxed">
									What sets me apart isn't theoretical knowledge, but hard-earned experience from rebuilding systems over weekends when something breaks, optimizing costs after shocking API bills, and finding practical solutions when fancy demos fail in the real world. Every mistake has been a valuable lesson in what separates working systems from impressive PowerPoints.
								</p>
							</div>
						</motion.div>

						{/* Timeline Section with visible line at start */}
						<div className="relative">
							{/* Timeline vertical line - changed to animate instead of whileInView */}
							<motion.div
								initial={{ scaleY: 0 }}
								animate={{ scaleY: 1 }}
								transition={{ duration: 1.5, delay: 0.4 }}
								className="absolute left-[40px] md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent/50 via-accent/30 to-accent/10"
								style={{ height: "calc(100% - 100px)" }}
							/>

							{/* Timeline items */}
							<div className="space-y-20 relative">
								{timelineItems.map((item, index) => (
									<motion.div
										key={`timeline-${index}`}
										initial={{ opacity: 0, y: 20 }}
										whileInView={{ opacity: 1, y: 0 }}
										viewport={{ once: true, margin: "-100px" }}
										transition={{ duration: 0.6, delay: 0.1 * index }}
										className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 items-center relative`}
									>
										{/* Year bubble - increased size and improved positioning */}
										<div className="absolute left-[32px] md:left-1/2 transform md:translate-x-[-50%] w-auto min-w-[4.5rem] h-16 px-4 rounded-full bg-black border-2 border-accent flex items-center justify-center z-10">
											<span className="text-accent font-mono text-xs font-bold whitespace-nowrap">{item.year}</span>
										</div>

										{/* Content card - increased margin */}
										<div className={`glass rounded-2xl border border-transparent hover:border-accent/30 transition-all duration-300 p-6 
                                       		${index % 2 === 0 ? 'md:mr-[10%] ml-[80px] md:ml-0' : 'md:ml-[10%] ml-[80px] md:ml-0'} 
                                       		w-full md:w-[42%] relative group mt-8 md:mt-0`}>
											<div className="absolute inset-0 bg-gradient-to-r from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
											
											<div className="relative">
												<div className="flex items-center gap-3 mb-3">
													<div className="p-2 bg-accent/10 rounded-full text-accent">
														{item.icon}
													</div>
													<h3 className="text-xl text-white font-medium group-hover:text-accent transition-colors duration-300">
														{item.title}
													</h3>
												</div>
												<p className="text-gray-400">
													{item.description}
												</p>
											</div>
										</div>
									</motion.div>
								))}
							</div>
						</div>

						{/* Skills and Achievements Section */}
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.6 }}
							className="mt-32 mb-16"
						>
							<h2 className="text-3xl font-display font-light text-white mb-8 relative inline-block">
								Key Achievements
								<span className="absolute -bottom-1 left-0 w-full h-[1px] bg-accent/50"></span>
							</h2>

							<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
								{content.sections.find(s => s.id === "implementation-impact")?.achievements?.map((achievement, i) => (
									<motion.div
										key={`achievement-${i}`}
										initial={{ opacity: 0, y: 10 }}
										whileInView={{ opacity: 1, y: 0 }}
										viewport={{ once: true }}
										transition={{ duration: 0.5, delay: 0.1 * i }}
										className="glass p-6 rounded-2xl border border-transparent hover:border-accent/30 transition-all duration-300 relative group"
									>
										<div className="absolute inset-0 bg-gradient-to-r from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
										
										<div className="relative flex items-start gap-4">
											<div className="flex-shrink-0 h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center text-accent">
												<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
													<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
												</svg>
											</div>
											<p className="text-gray-300 leading-relaxed">{achievement}</p>
										</div>
									</motion.div>
								))}
							</div>
						</motion.div>

						{/* Philosophy Section */}
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.6 }}
							className="mt-16 mb-16 glass p-8 rounded-2xl border border-transparent hover:border-accent/30 transition-all duration-300 relative group"
						>
							<div className="absolute inset-0 bg-gradient-to-r from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
							
							<div className="relative">
								<h2 className="text-2xl font-display font-light text-white mb-5 group-hover:text-accent transition-colors duration-300">
									{content.sections.find(s => s.id === "vision-approach")?.title || "My Work Philosophy"}
								</h2>
								{content.sections.find(s => s.id === "vision-approach")?.content?.map((paragraph, i) => (
									<p key={`philosophy-${i}`} className="text-lg text-gray-400 mb-4 leading-relaxed">
										{paragraph}
									</p>
								))}
							</div>
						</motion.div>

						{/* Call to Action */}
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.6, delay: 0.8 }}
							className="glass p-8 rounded-2xl text-center mt-16 border border-transparent hover:border-accent/30 transition-all duration-300 relative group"
						>
							<h2 className="text-2xl font-display font-light text-white mb-4 group-hover:text-accent transition-colors duration-300">
								{content.cta.title}
							</h2>
							<p className="text-lg text-gray-400 mb-8">
								{content.cta.description}
							</p>
							<a
								href={content.cta.buttonHref}
								className="inline-flex items-center gap-2 text-accent hover:text-white transition-colors duration-300 group-hover:gap-3"
							>
								{content.cta.buttonText}
								<svg
									className="w-4 h-4"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
									aria-hidden="true"
								>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M17 8l4 4m0 0l-4 4m4-4H3"
									/>
								</svg>
							</a>
						</motion.div>
					</motion.div>
				</div>
			</section>
		</main>
	);
}