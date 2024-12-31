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

	const [isAtTop, setIsAtTop] = useState(true);

	useEffect(() => {
		const unsubscribe = scrollY.on("change", (latest) => {
			setIsAtTop(latest < 100);
		});
		setIsAtTop(window.scrollY < 100);
		return () => unsubscribe();
	}, [scrollY]);

	return (
		<section className="relative min-h-[calc(100dvh-4rem)] sm:min-h-[calc(100dvh-6rem)] bg-[#0A0A0A] flex flex-col justify-between overflow-hidden">
			{/* Background Elements with Parallax */}
			<motion.div className="absolute inset-0" style={{ y: parallaxY }}>
				<ParticlesBackground />
			</motion.div>

			{/* Main Content */}
			<motion.div
				className="container flex flex-col justify-center flex-1 relative z-10 -mt-16 sm:mt-0"
				style={{
					y: titleY,
					opacity: opacityHero,
					scale: scaleHero,
				}}
			>
				<div className="max-w-3xl space-y-4 xs:space-y-5 sm:space-y-6">
					<motion.div
						initial={{ opacity: 0, x: -20 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
						className="inline-block text-accent font-mono text-[0.7rem] xs:text-xs sm:text-sm tracking-widest uppercase relative"
					>
						<span className="relative z-10 px-2 py-1">
							Enterprise Solutions Architect & Technical Leader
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
						className="font-display text-[1.75rem] xs:text-[2rem] sm:text-4xl md:text-5xl lg:text-7xl font-light tracking-tight text-white"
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
								P
							</motion.span>
							<motion.span
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{
									duration: 0.01,
									delay: 0.9,
								}}
							>
								r
							</motion.span>
							<motion.span
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{
									duration: 0.01,
									delay: 1.0,
								}}
							>
								o
							</motion.span>
							<motion.span
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{
									duration: 0.01,
									delay: 1.1,
								}}
							>
								d
							</motion.span>
							<motion.span
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{
									duration: 0.01,
									delay: 1.2,
								}}
							>
								u
							</motion.span>
							<motion.span
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{
									duration: 0.01,
									delay: 1.3,
								}}
							>
								c
							</motion.span>
							<motion.span
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{
									duration: 0.01,
									delay: 1.4,
								}}
							>
								t
							</motion.span>
							<motion.span
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{
									duration: 0.01,
									delay: 1.5,
								}}
							>
								i
							</motion.span>
							<motion.span
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{
									duration: 0.01,
									delay: 1.6,
								}}
							>
								o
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
								-
							</motion.span>
							<motion.span
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{
									duration: 0.01,
									delay: 1.9,
								}}
							>
								R
							</motion.span>
							<motion.span
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{
									duration: 0.01,
									delay: 2.0,
								}}
							>
								e
							</motion.span>
							<motion.span
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{
									duration: 0.01,
									delay: 2.1,
								}}
							>
								a
							</motion.span>
							<motion.span
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{
									duration: 0.01,
									delay: 2.2,
								}}
							>
								d
							</motion.span>
							<motion.span
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{
									duration: 0.01,
									delay: 2.3,
								}}
							>
								y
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
						<motion.span className="text-accent relative inline-block group">
							Enterprise Systems
						</motion.span>{" "}
						that Scale
					</motion.h1>
					<motion.p
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
						className="text-base xs:text-lg sm:text-xl text-gray-300 font-light leading-relaxed max-w-2xl"
					>
						Helping tech leaders build scalable enterprise systems that deliver
						measurable ROI. From concept to production, I architect solutions
						that drive real business impact through modern architectures,
						cloud-native solutions, and innovative technologies.
					</motion.p>

					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
						className="flex flex-col sm:flex-row gap-2 sm:gap-4 pt-2 sm:pt-4"
					>
						<HeroButton
							href="/contact"
							variant="primary"
							text="Let's discuss your project"
						/>
						<HeroButton
							href="/expertise"
							variant="secondary"
							text="Explore my expertise"
						/>
					</motion.div>
				</div>
			</motion.div>

			{/* Scroll Indicator */}
			{isAtTop && (
				<motion.div
					className="absolute left-0 right-0 bottom-4 xs:bottom-6 sm:bottom-8 mx-auto w-full max-w-screen-xl z-40"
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
