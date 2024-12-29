import { motion, MotionValue } from "framer-motion";

interface ScrollIndicatorProps {
	opacityHero: MotionValue<number>;
}

export default function ScrollIndicator({ opacityHero }: ScrollIndicatorProps) {
	return (
		<motion.div
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 1.2 }}
			style={{ opacity: opacityHero }}
			className="absolute bottom-[12vh] sm:bottom-[16vh] left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-3 pointer-events-none select-none"
		>
			<motion.span
				className="text-gray-400 text-sm bg-black/30 px-3 py-1 rounded-full backdrop-blur-sm"
				animate={{ y: [0, 4, 0] }}
				transition={{
					duration: 2,
					repeat: Number.POSITIVE_INFINITY,
					ease: "easeInOut",
				}}
			>
				Explore my work
			</motion.span>
			<motion.div
				className="relative w-5 h-5 text-accent"
				animate={{ y: [0, 8, 0] }}
				transition={{
					duration: 1.5,
					repeat: Number.POSITIVE_INFINITY,
					ease: "easeInOut",
				}}
			>
				{/* Glow effect */}
				<motion.div
					className="absolute inset-0 bg-accent/20 rounded-full blur-md"
					animate={{
						scale: [1, 1.5, 1],
						opacity: [0.5, 0.2, 0.5],
					}}
					transition={{
						duration: 1.5,
						repeat: Number.POSITIVE_INFINITY,
						ease: "easeInOut",
					}}
				/>

				<svg
					fill="none"
					stroke="currentColor"
					viewBox="0 0 24 24"
					aria-hidden="true"
					className="relative z-10"
				>
					<motion.path
						strokeLinecap="round"
						strokeLinejoin="round"
						strokeWidth={2}
						d="M19 14l-7 7m0 0l-7-7m7 7V3"
						initial={{ pathLength: 0, opacity: 0.2 }}
						animate={{
							pathLength: [0, 1, 0],
							opacity: [0.2, 1, 0.2],
						}}
						transition={{
							duration: 2,
							repeat: Number.POSITIVE_INFINITY,
							ease: "easeInOut",
						}}
					/>
				</svg>
			</motion.div>
		</motion.div>
	);
}
