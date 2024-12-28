"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const menuItems = [
	{ label: "About", href: "#about" },
	{ label: "Expertise", href: "#expertise" },
	{ label: "Projects", href: "#projects" },
	{ label: "Contact", href: "#contact" },
];

export default function MobileMenu() {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<div className="md:hidden">
			<button
				type="button"
				onClick={() => setIsOpen(true)}
				className="p-2 text-white hover:text-accent transition-colors"
				aria-label="Open menu"
			>
				<svg
					className="w-6 h-6"
					fill="none"
					stroke="currentColor"
					viewBox="0 0 24 24"
					aria-hidden="true"
				>
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						strokeWidth={2}
						d="M4 6h16M4 12h16M4 18h16"
					/>
				</svg>
			</button>

			<AnimatePresence>
				{isOpen && (
					<>
						<motion.div
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
							transition={{ duration: 0.2 }}
							className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
							onClick={() => setIsOpen(false)}
						/>
						<motion.div
							initial={{ x: "100%" }}
							animate={{ x: 0 }}
							exit={{ x: "100%" }}
							transition={{ type: "tween", duration: 0.3 }}
							className="fixed top-0 right-0 w-full max-w-sm h-full bg-secondary z-50 px-8 py-6"
						>
							<div className="flex justify-end mb-8">
								<button
									type="button"
									onClick={() => setIsOpen(false)}
									className="p-2 text-white hover:text-accent transition-colors"
									aria-label="Close menu"
								>
									<svg
										className="w-6 h-6"
										fill="none"
										stroke="currentColor"
										viewBox="0 0 24 24"
										aria-hidden="true"
									>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth={2}
											d="M6 18L18 6M6 6l12 12"
										/>
									</svg>
								</button>
							</div>
							<nav className="space-y-6">
								{menuItems.map((item) => (
									<a
										key={item.label}
										href={item.href}
										onClick={() => setIsOpen(false)}
										className="block text-2xl font-light text-white hover:text-accent transition-colors duration-300"
									>
										{item.label}
									</a>
								))}
							</nav>
							<div className="absolute bottom-8 left-8 right-8">
								<div className="border-t border-gray-800 pt-8">
									<a
										href="mailto:petruarakiss@gmail.com"
										className="block text-lg font-light text-accent hover:text-accent-dark transition-colors duration-300"
									>
										petruarakiss@gmail.com
									</a>
								</div>
							</div>
						</motion.div>
					</>
				)}
			</AnimatePresence>
		</div>
	);
}
