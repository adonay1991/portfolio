"use client";

import { motion, useScroll } from "framer-motion";
import { useEffect, useState } from "react";

export default function ScrollToTop() {
	const { scrollY } = useScroll();
	const [isVisible, setIsVisible] = useState(false);

	useEffect(() => {
		const unsubscribe = scrollY.on("change", (latest) => {
			// Show after scrolling down more than one viewport height
			setIsVisible(latest > window.innerHeight);
		});

		return () => unsubscribe();
	}, [scrollY]);

	const handleClick = () => {
		window.scrollTo({ top: 0, behavior: "smooth" });
	};

	if (!isVisible) return null;

	return (
		<motion.button
			onClick={handleClick}
			className="fixed right-6 bottom-6 md:right-8 md:bottom-8 z-50 group"
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			exit={{ opacity: 0, y: 20 }}
			transition={{ duration: 0.3 }}
			whileHover={{ y: -2 }}
			whileTap={{ scale: 0.95 }}
			title="Back to top"
			aria-label="Scroll to top of page"
		>
			{/* Minimalist design with border and arrow */}
			<div className="relative">
				{/* Background circle with border */}
				<div className="w-12 h-12 rounded-full border border-gray-800 bg-gray-950/80 backdrop-blur-sm group-hover:border-gray-700 group-hover:bg-gray-900/90 transition-all duration-300" />
				
				{/* Arrow icon */}
				<svg
					className="absolute inset-0 m-auto w-5 h-5 text-gray-400 group-hover:text-white transition-colors duration-300"
					fill="none"
					stroke="currentColor"
					viewBox="0 0 24 24"
					aria-hidden="true"
				>
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						strokeWidth={1.5}
						d="M12 19V5m0 0l-7 7m7-7l7 7"
					/>
				</svg>
				
				{/* Optional: Pulse effect on hover */}
				<div className="absolute inset-0 rounded-full border border-gray-700 scale-100 opacity-0 group-hover:scale-110 group-hover:opacity-100 transition-all duration-500" />
			</div>
		</motion.button>
	);
}
