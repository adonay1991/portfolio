import type { MotionValue } from "framer-motion";
import { motion, useScroll, useTransform } from "framer-motion";
import ParticlesBackground from "./particles-background";
import HeroButton from "./hero-button";
import ScrollIndicator from "./scroll-indicator";
import { useState, useEffect } from "react";

export default function HeroSection() {
	const { scrollY } = useScroll();
	const titleY = useTransform(scrollY, [0, 200], [0, 50]);
	const opacityHero = useTransform(scrollY, [0, 200], [1, 0]);
	const scaleHero = useTransform(scrollY, [0, 200], [1, 0.98]);
	const scrollIndicatorOpacity = useTransform(scrollY, [0, 100], [1, 0]);
	const parallaxY = useTransform(scrollY, [0, 500], [0, 150]);

	// Add state to track if we're at the top
	const [isAtTop, setIsAtTop] = useState(true);

	useEffect(() => {
		const unsubscribe = scrollY.on("change", (latest) => {
			setIsAtTop(latest < 100);
		});

		// Check initial position
		setIsAtTop(window.scrollY < 100);

		return () => unsubscribe();
	}, [scrollY]);

	return (
		<section className="relative min-h-[100dvh] bg-[#0A0A0A] flex flex-col justify-between overflow-hidden">
			{/* Background Elements with Parallax */}
			<motion.div className="absolute inset-0" style={{ y: parallaxY }}>
				<ParticlesBackground />
			</motion.div>

			{/* Main Content */}
			<motion.div
				className="container flex flex-col pt-12 sm:pt-20 relative z-10"
				style={{
					y: titleY,
					opacity: opacityHero,
					scale: scaleHero,
				}}
			>
				<div className="max-w-3xl space-y-5 sm:space-y-6">
					<motion.div
						initial={{ opacity: 0, x: -20 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
						className="inline-block text-accent font-mono text-xs md:text-sm tracking-widest uppercase relative"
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
						className="font-display text-[2rem] sm:text-4xl md:text-5xl lg:text-7xl font-light tracking-tight text-white"
					>
						Building{" "}
						<motion.span
							className="text-accent relative inline-block group"
							initial={{ opacity: 1 }}
							animate={{ opacity: 1 }}
						>
							<motion.span
								initial={{ width: "0%" }}
								animate={{ width: "100%" }}
								transition={{
									duration: 0.4,
									delay: 0.4,
									ease: "easeInOut",
								}}
								className="absolute inset-0 bg-accent/10 -z-10 rounded-md"
							/>
							<motion.span
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{
									duration: 0.01,
									delay: 0.8,
								}}
							>
								i
							</motion.span>
							<motion.span
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{
									duration: 0.01,
									delay: 0.9,
								}}
							>
								n
							</motion.span>
							<motion.span
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{
									duration: 0.01,
									delay: 1.0,
								}}
							>
								t
							</motion.span>
							<motion.span
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{
									duration: 0.01,
									delay: 1.1,
								}}
							>
								e
							</motion.span>
							<motion.span
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{
									duration: 0.01,
									delay: 1.2,
								}}
							>
								l
							</motion.span>
							<motion.span
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{
									duration: 0.01,
									delay: 1.3,
								}}
							>
								l
							</motion.span>
							<motion.span
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{
									duration: 0.01,
									delay: 1.4,
								}}
							>
								i
							</motion.span>
							<motion.span
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{
									duration: 0.01,
									delay: 1.5,
								}}
							>
								g
							</motion.span>
							<motion.span
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{
									duration: 0.01,
									delay: 1.6,
								}}
							>
								e
							</motion.span>
							<motion.span
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{
									duration: 0.01,
									delay: 1.7,
								}}
							>
								n
							</motion.span>
							<motion.span
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{
									duration: 0.01,
									delay: 1.8,
								}}
							>
								t
							</motion.span>
							<motion.span
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{
									duration: 0.01,
									delay: 1.9,
								}}
							>
								{" "}
							</motion.span>
							<motion.span
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{
									duration: 0.01,
									delay: 2.0,
								}}
							>
								s
							</motion.span>
							<motion.span
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{
									duration: 0.01,
									delay: 2.1,
								}}
							>
								y
							</motion.span>
							<motion.span
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{
									duration: 0.01,
									delay: 2.2,
								}}
							>
								s
							</motion.span>
							<motion.span
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{
									duration: 0.01,
									delay: 2.3,
								}}
							>
								t
							</motion.span>
							<motion.span
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{
									duration: 0.01,
									delay: 2.4,
								}}
							>
								e
							</motion.span>
							<motion.span
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{
									duration: 0.01,
									delay: 2.5,
								}}
							>
								m
							</motion.span>
							<motion.span
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{
									duration: 0.01,
									delay: 2.6,
								}}
							>
								s
							</motion.span>
							<motion.span
								className="inline-block w-[3px] h-[1.2em] bg-accent ml-1 relative top-[1px]"
								initial={{ opacity: 0 }}
								animate={{
									opacity: [1, 0],
								}}
								transition={{
									duration: 0.5,
									repeat: Number.POSITIVE_INFINITY,
									ease: "linear",
									delay: 0.8,
								}}
							/>
						</motion.span>{" "}
						for the next generation
					</motion.h1>
					<motion.p
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
						className="text-sm sm:text-base md:text-lg text-gray-300 font-light leading-relaxed max-w-2xl"
					>
						Helping businesses leverage AI and ML to build scalable, innovative
						solutions. Specialized in multi-agent systems, RAG architectures,
						and enterprise AI solutions.
					</motion.p>

					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
						className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2 sm:pt-4"
					>
						<HeroButton
							href="/contact"
							variant="primary"
							text="Schedule a consultation"
						/>
						<HeroButton
							href="/expertise"
							variant="secondary"
							text="View services"
						/>
					</motion.div>
				</div>
			</motion.div>

			{/* Scroll Indicator */}
			{isAtTop && (
				<motion.div
					className="fixed left-0 right-0 bottom-8 mx-auto w-full max-w-screen-xl z-50"
					initial={{ opacity: 0, y: 10 }}
					animate={{ opacity: 1, y: 0 }}
					exit={{ opacity: 0, y: 10 }}
					transition={{
						duration: 0.6,
						delay: 1,
						ease: [0.16, 1, 0.3, 1],
					}}
					style={{ opacity: scrollIndicatorOpacity }}
				>
					<ScrollIndicator opacityHero={opacityHero} />
				</motion.div>
			)}
		</section>
	);
}
