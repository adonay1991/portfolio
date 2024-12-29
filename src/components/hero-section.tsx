import type { MotionValue } from "framer-motion";
import { motion, useScroll, useTransform } from "framer-motion";
import ParticlesBackground from "./particles-background";
import HeroButton from "./hero-button";
import ScrollIndicator from "./scroll-indicator";

export default function HeroSection() {
	const { scrollY } = useScroll();
	const titleY = useTransform(scrollY, [0, 200], [0, 50]);
	const opacityHero = useTransform(scrollY, [0, 200], [1, 0]);
	const scaleHero = useTransform(scrollY, [0, 200], [1, 0.98]);
	const blurHero = useTransform(scrollY, [0, 200], [0, 10]);

	return (
		<section className="relative h-[90vh] flex items-start pt-32 overflow-hidden">
			<div className="absolute inset-0">
				<ParticlesBackground />
			</div>
			<motion.div
				className="relative container"
				style={{
					y: titleY,
					opacity: opacityHero,
					scale: scaleHero,
					filter: blurHero.get() > 0 ? `blur(${blurHero.get()}px)` : undefined,
				}}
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
						Helping businesses leverage AI and ML to build scalable, innovative
						solutions. Specialized in multi-agent systems, RAG architectures,
						and enterprise AI solutions.
					</motion.p>
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
						className="flex flex-wrap gap-4 pt-6"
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
			<ScrollIndicator opacityHero={opacityHero} />
		</section>
	);
}
