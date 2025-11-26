import type { MotionValue } from "framer-motion";
import { motion } from "framer-motion";

interface ScrollIndicatorProps {
	opacityHero: MotionValue<number>;
}

export default function ScrollIndicator({ opacityHero }: ScrollIndicatorProps) {
	return (
		<motion.div
			className="flex flex-col items-center justify-center gap-2"
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			transition={{
				duration: 0.8,
				ease: "easeOut",
				times: [0, 0.5, 1],
			}}
		>
			<motion.span
				className="text-gray-200 text-xs tracking-wide font-light text-center font-mono"
				animate={{ opacity: [0.7, 1, 0.7] }}
				transition={{
					duration: 2,
					repeat: Number.POSITIVE_INFINITY,
					ease: "easeInOut",
					times: [0, 0.5, 1],
				}}
			>
				Explore Technical Expertise
			</motion.span>

			{/* Mouse Icon */}
			<motion.div
				className="relative w-4 h-7 rounded-full border-2 border-gray-200/80 p-1 mx-auto"
				initial={{ y: 0 }}
				animate={{ y: [0, 2, 0] }}
				transition={{
					duration: 1.5,
					repeat: Number.POSITIVE_INFINITY,
					ease: "easeInOut",
					times: [0, 0.5, 1],
				}}
			>
				<motion.div
					className="w-1 h-1.5 bg-accent/80 rounded-full mx-auto"
					animate={{
						y: [0, 6, 0],
						opacity: [0.8, 0.4, 0.8],
					}}
					transition={{
						duration: 1.5,
						repeat: Number.POSITIVE_INFINITY,
						ease: "easeInOut",
						times: [0, 0.5, 1],
					}}
				/>
			</motion.div>
		</motion.div>
	);
}