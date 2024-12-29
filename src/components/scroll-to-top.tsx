import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

export default function ScrollToTop() {
	const { scrollY } = useScroll();
	const [isVisible, setIsVisible] = useState(false);

	useEffect(() => {
		const unsubscribe = scrollY.on("change", (latest) => {
			setIsVisible(latest > 800);
		});

		return () => unsubscribe();
	}, [scrollY]);

	const handleClick = () => {
		window.scrollTo({ top: 0, behavior: "smooth" });
	};

	const opacity = useTransform(scrollY, [600, 800], [0, 1]);

	if (!isVisible) return null;

	return (
		<motion.button
			onClick={handleClick}
			className="fixed right-8 bottom-8 z-50 p-3 rounded-full bg-accent/10 hover:bg-accent/20 transition-colors duration-300"
			initial={{ opacity: 0, scale: 0.8 }}
			animate={{ opacity: 1, scale: 1 }}
			exit={{ opacity: 0, scale: 0.8 }}
			style={{ opacity }}
			whileHover={{ scale: 1.1 }}
			whileTap={{ scale: 0.95 }}
			title="Scroll to top"
			aria-label="Scroll to top of page"
		>
			<svg
				className="w-6 h-6 text-accent"
				fill="none"
				stroke="currentColor"
				viewBox="0 0 24 24"
				aria-hidden="true"
			>
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					strokeWidth={2}
					d="M5 10l7-7m0 0l7 7m-7-7v18"
				/>
			</svg>
		</motion.button>
	);
}
