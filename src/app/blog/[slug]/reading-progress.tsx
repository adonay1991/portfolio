"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ReadingProgress() {
	const { scrollYProgress } = useScroll();
	const scaleX = useSpring(scrollYProgress, {
		stiffness: 100,
		damping: 30,
		restDelta: 0.001,
	});

	return (
		<>
			<motion.div
				className="fixed top-0 left-0 right-0 h-1 bg-accent origin-left z-50"
				style={{ scaleX }}
			/>
			<motion.div 
				className="fixed bottom-8 right-8 px-3 py-1.5 bg-black/80 border border-accent/20 rounded-full text-xs font-mono text-accent z-50 shadow-lg shadow-accent/5"
				style={{ opacity: scrollYProgress, scale: scrollYProgress }}
			>
				<motion.span style={{ opacity: scrollYProgress }}>
					{Math.round(scrollYProgress.get() * 100)}% read
				</motion.span>
			</motion.div>
		</>
	);
}
