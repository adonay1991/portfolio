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
			year: "2013-2016",
			title: "University Education",
			description: "Licenciatura in International Business at Universidad 'Alejandro de Humboldt'. Building a foundation in business processes and international trade.",
			icon: (
				<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
					<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
					<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.083 0 01.665-6.479L12 14z" />
				</svg>
			)
		},
		{
			year: "2019-2021",
			title: "Freelance Software Engineer",
			description: "Developed customized web solutions for various clients using React, Vue, and Node.js. Managed the full software development lifecycle from planning to deployment.",
			icon: (
				<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
					<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
				</svg>
			)
		},
		{
			year: "2020-2021",
			title: "Full-Stack Bootcamp",
			description: "Completed NEOLAND Full-Stack Bootcamp (MEAN Stack), deepening technical skills in modern web development.",
			icon: (
				<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
					<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
				</svg>
			)
		},
		{
			year: "2021-2024",
			title: "Frontend Developer at Atlax 360",
			description: "Developed and maintained highly optimized frontend components in React, Next.js, and Vue. Implemented complex UI/UX solutions and utilized Agile methodologies.",
			icon: (
				<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
					<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
				</svg>
			)
		},
		{
			year: "2024-Present",
			title: "Lead Frontend Developer at Atlax 360",
			description: "Leading the Frontend Platform team, designing scalable architectures, and mentoring developers. Ensuring high-quality project delivery and adopting new technologies.",
			icon: (
				<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
					<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
				</svg>
			)
		}
	];

	return (
		<main className="min-h-screen relative overflow-hidden bg-transparent">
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
									Hi! I'm Adonay Rodríguez, a Lead Frontend Developer & Engineering Manager with a strong passion for crafting cutting-edge web platforms. My expertise spans React, Next.js, and Vue, where I focus on building scalable, high-performance, and visually stunning user experiences.
								</p>
								<p className="text-xl text-gray-300 mb-6 leading-relaxed">
									With years of hands-on coding and leadership, I bridge the gap between design and engineering, ensuring every project not only meets technical requirements but also pushes the boundaries of innovation. I thrive on problem-solving, creating efficient solutions, and leading frontend teams to success.
								</p>
								<p className="text-xl text-gray-300 leading-relaxed">
									Whether it’s architecting robust frontend systems or mentoring mid/junior developers, I’m dedicated to staying at the forefront of frontend technologies, always ready to adopt new methodologies to deliver top-tier results.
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
                                       		${index % 2 === 0 ? 'md:mr-auto ml-[80px] md:ml-0' : 'md:ml-auto ml-[80px] md:ml-0'} 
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