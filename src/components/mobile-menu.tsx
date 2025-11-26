"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";

const menuItems = [
	{ label: "Expertise", href: "/expertise" },
	{ label: "Projects", href: "/projects" },
	{ label: "About", href: "/about" },
	{ label: "Blog", href: "/blog" },
	{ label: "Contact", href: "/contact" },
];

const menuVariants: any = {
	closed: {
		opacity: 0,
		x: "100%",
		transition: {
			duration: 0.3,
			ease: [0.16, 1, 0.3, 1],
			staggerChildren: 0.03,
			staggerDirection: -1,
			when: "afterChildren",
		},
	},
	open: {
		opacity: 1,
		x: 0,
		transition: {
			duration: 0.6,
			ease: [0.16, 1, 0.3, 1],
			staggerChildren: 0.08,
			delayChildren: 0.2,
			when: "beforeChildren",
		},
	},
};

const itemVariants: any = {
	closed: {
		opacity: 0,
		x: 20,
		transition: {
			duration: 0.2,
		},
	},
	open: {
		opacity: 1,
		x: 0,
		transition: {
			duration: 0.4,
			ease: [0.16, 1, 0.3, 1],
		},
	},
};

const MenuIcon = ({ isOpen }: { isOpen: boolean }) => {
	return (
		<motion.svg
			className="w-6 h-6"
			viewBox="0 0 24 24"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
			aria-hidden="true"
		>
			<motion.path
				animate={isOpen ? "open" : "closed"}
				initial="closed"
				variants={{
					closed: { d: "M6 7h12l3 0", opacity: 1 },
					open: { d: "M6 6l12 12", opacity: 1 },
				}}
				transition={{
					duration: 0.4,
					ease: [0.16, 1, 0.3, 1],
				}}
				stroke="currentColor"
				strokeWidth="1.5"
				strokeLinecap="round"
			/>
			<motion.path
				animate={isOpen ? "open" : "closed"}
				initial="closed"
				variants={{
					closed: { d: "M6 12h8l6 0", opacity: 1 },
					open: { opacity: 0, x: 20 },
				}}
				transition={{
					duration: 0.3,
					ease: [0.16, 1, 0.3, 1],
				}}
				stroke="currentColor"
				strokeWidth="1.5"
				strokeLinecap="round"
			/>
			<motion.path
				animate={isOpen ? "open" : "closed"}
				initial="closed"
				variants={{
					closed: { d: "M6 17h14l1 0", opacity: 1 },
					open: { d: "M18 6l-12 12", opacity: 1 },
				}}
				transition={{
					duration: 0.4,
					ease: [0.16, 1, 0.3, 1],
				}}
				stroke="currentColor"
				strokeWidth="1.5"
				strokeLinecap="round"
			/>
		</motion.svg>
	);
};

export default function MobileMenu() {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<div className="md:hidden">
			<button
				type="button"
				onClick={() => setIsOpen(!isOpen)}
				className="relative p-3 text-accent hover:text-white transition-all duration-500 group"
				aria-label={isOpen ? "Close menu" : "Open menu"}
			>
				<MenuIcon isOpen={isOpen} />
				<motion.span
					className="absolute -inset-2 rounded-full bg-accent/10 opacity-0 group-hover:opacity-100"
					transition={{ duration: 0.5 }}
				/>
			</button>

			<AnimatePresence>
				{isOpen && (
					<>
						<motion.div
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
							transition={{ duration: 0.3 }}
							className="fixed inset-0 bg-black/80 backdrop-blur-md z-50"
							onClick={() => setIsOpen(false)}
						/>
						<motion.div
							variants={menuVariants}
							initial="closed"
							animate="open"
							exit="closed"
							className="fixed top-0 right-0 w-full h-full bg-black/95 backdrop-blur-lg z-50 flex flex-col"
						>
							<motion.div
								className="flex justify-between items-center px-8 py-8"
								initial={{ opacity: 0, y: -20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.5, delay: 0.1 }}
							>
								<Link
									href="/"
									className="group relative flex items-center"
									onClick={() => setIsOpen(false)}
								>
									<span className="font-logo text-2xl font-medium tracking-tight bg-gradient-to-r from-accent via-accent to-white bg-clip-text text-transparent hover:from-white hover:via-accent hover:to-accent transition-all duration-500 ease-out">
										adonayrodriguez
									</span>
									<span className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-accent via-accent to-white transition-all duration-300 ease-out group-hover:w-full" />
								</Link>
								<button
									type="button"
									onClick={() => setIsOpen(false)}
									className="relative p-3 text-white/90 hover:text-accent transition-all duration-500 group"
									aria-label="Close menu"
								>
									<MenuIcon isOpen={true} />
									<motion.span
										className="absolute -inset-3 rounded-xl bg-accent/5 opacity-0 group-hover:opacity-100"
										transition={{ duration: 0.5 }}
									/>
								</button>
							</motion.div>

							<nav className="flex-1 overflow-y-auto py-12">
								<div className="px-8 space-y-8">
									{menuItems.map((item) => (
										<motion.div
											key={item.label}
											variants={itemVariants}
											className="overflow-hidden"
										>
											<Link
												href={item.href}
												onClick={() => setIsOpen(false)}
												className="group relative py-3 block"
											>
												<span className="relative z-10 text-[2rem] font-light text-white/90 transition-all duration-300 ease-out group-hover:text-accent">
													{item.label}
												</span>
												<span className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-accent to-white transition-all duration-300 ease-out group-hover:w-full" />
											</Link>
										</motion.div>
									))}
								</div>
							</nav>

							<motion.div
								className="px-8 py-10 border-t border-white/10"
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.5, delay: 0.3 }}
							>
								<Link
									href="/contact"
									onClick={() => setIsOpen(false)}
									className="group flex items-center justify-between gap-4"
								>
									<span className="text-xl sm:text-2xl font-light text-white/90 group-hover:text-accent transition-all duration-300">
										Ready to innovate? Let's talk
									</span>
									<motion.svg
										className="w-6 h-6 text-accent"
										viewBox="0 0 24 24"
										fill="none"
										xmlns="http://www.w3.org/2000/svg"
										aria-hidden="true"
									>
										<motion.path
											d="M5 12h14M13 6l6 6-6 6"
											stroke="currentColor"
											strokeWidth="1.5"
											strokeLinecap="round"
											strokeLinejoin="round"
										/>
									</motion.svg>
								</Link>
							</motion.div>
						</motion.div>
					</>
				)}
			</AnimatePresence>
		</div>
	);
}
