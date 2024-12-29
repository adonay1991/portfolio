import type { MotionValue } from "framer-motion";
import { motion } from "framer-motion";

interface ScrollIndicatorProps {
	opacityHero: MotionValue<number>;
}

export default function ScrollIndicator({ opacityHero }: ScrollIndicatorProps) {
	return (
		<motion.div
			className="flex flex-col items-center gap-2"
			animate={{ opacity: [0.7, 1, 0.7] }}
			transition={{
				duration: 3,
				repeat: Number.POSITIVE_INFINITY,
				ease: "easeInOut",
			}}
		>
			<motion.span className="text-gray-200 text-xs tracking-wide font-light">
				Scroll to explore my work
			</motion.span>

			{/* Mouse Icon */}
			<motion.div
				className="relative w-5 h-8 rounded-full border-2 border-gray-200 p-1"
				initial={{ y: 0 }}
				animate={{ y: [0, 4, 0] }}
				transition={{
					duration: 2,
					repeat: Number.POSITIVE_INFINITY,
					ease: "easeInOut",
				}}
			>
				<motion.div
					className="w-1 h-1.5 bg-accent rounded-full mx-auto"
					animate={{
						y: [0, 8, 0],
						opacity: [1, 0.3, 1],
					}}
					transition={{
						duration: 2,
						repeat: Number.POSITIVE_INFINITY,
						ease: "easeInOut",
					}}
				/>
			</motion.div>
		</motion.div>
	);
}
