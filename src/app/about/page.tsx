"use client";

import { motion, useScroll } from "framer-motion";
import DynamicBackground from "@/components/ui/dynamic-background";
import { useConsoleArt } from "@/hooks/useConsoleArt";
import { useAboutContent } from "@/hooks/useSiteContent";

export default function AboutPage() {
	const { scrollY } = useScroll();
	const content = useAboutContent();
	useConsoleArt("about");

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
						className="max-w-4xl mx-auto"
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

						{/* Enhanced Content Sections */}
						<div className="space-y-12 text-gray-400 font-light">
							{content.sections.map((section, index) => (
								<motion.div
									key={section.id}
									initial={{ opacity: 0, y: 20 }}
									whileInView={{ opacity: 1, y: 0 }}
									viewport={{ once: true }}
									transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
									className="glass p-8 rounded-2xl border border-transparent hover:border-accent/30 transition-all duration-300 relative group"
								>
									{/* Accent line animation */}
									<motion.div
										className="absolute -left-2 top-0 w-1 h-full bg-accent/30 rounded-full"
										initial={{ scaleY: 0 }}
										whileInView={{ scaleY: 1 }}
										viewport={{ once: true }}
										transition={{ duration: 0.8, delay: 0.6 + index * 0.1 }}
									/>

									{/* Background gradient animation */}
									<div className="absolute inset-0 bg-gradient-to-r from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />

									<div className="relative">
										<h2 className="text-2xl font-display font-light text-white mb-4 group-hover:text-accent transition-colors duration-300">
											{section.title}
										</h2>
										{section.content?.map((paragraph, i) => {
											const isLastParagraph =
												i === (section.content?.length ?? 0) - 1;
											return (
												<p
													key={`${section.id}-p${i}`}
													className={`text-lg leading-relaxed ${!isLastParagraph ? "mb-6" : ""}`}
												>
													{paragraph}
												</p>
											);
										})}
										{section.achievements && (
											<ul className="space-y-6">
												{section.achievements.map((achievement, i) => (
													<motion.li
														key={`${section.id}-achievement${i}`}
														initial={{ opacity: 0, x: -20 }}
														whileInView={{ opacity: 1, x: 0 }}
														viewport={{ once: true }}
														transition={{ duration: 0.4, delay: 0.9 + i * 0.1 }}
														className="flex items-start gap-3 group/item"
													>
														<div className="relative flex h-6 w-6 flex-shrink-0 items-center justify-center">
															<div className="absolute h-full w-full rounded-full bg-accent/10 group-hover/item:bg-accent/20 transition-colors duration-300" />
															<svg
																className="relative w-4 h-4 text-accent"
																fill="none"
																stroke="currentColor"
																viewBox="0 0 24 24"
																aria-hidden="true"
															>
																<path
																	strokeLinecap="round"
																	strokeLinejoin="round"
																	strokeWidth={2}
																	d="M9 12l2 2 4-4"
																/>
															</svg>
														</div>
														<span className="text-lg group-hover/item:text-white transition-colors duration-300">
															{achievement}
														</span>
													</motion.li>
												))}
											</ul>
										)}
									</div>
								</motion.div>
							))}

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
						</div>
					</motion.div>
				</div>
			</section>
		</main>
	);
}
