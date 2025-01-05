"use client";

import { motion } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { ErrorParticles, RandomAIMessage } from "@/components/404";

export default function NotFound() {
	const [mounted, setMounted] = useState(false);

	useEffect(() => {
		setMounted(true);
	}, []);

	return (
		<div className="relative min-h-screen overflow-hidden bg-[#0A0A0A]">
			{/* Background Vignette */}
			<div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/90 pointer-events-none z-10" />

			{/* 3D Animation */}
			<div className="absolute inset-0">
				{mounted && (
					<Canvas
						camera={{ position: [0, 0, 5], fov: 75 }}
						style={{ background: "transparent", cursor: "crosshair" }}
					>
						<ErrorParticles />
					</Canvas>
				)}
			</div>

			{/* Content */}
			<div className="relative z-50 container min-h-screen flex flex-col items-center justify-center text-center">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6 }}
					className="max-w-2xl mx-auto space-y-12"
				>
					{/* Error Code */}
					<motion.div
						initial={{ opacity: 0, scale: 0.8 }}
						animate={{ opacity: 1, scale: 1 }}
						transition={{ duration: 0.8, delay: 0.2 }}
						className="relative inline-block"
					>
						<motion.div
							className="absolute inset-0 blur-[100px] bg-accent/40 rounded-full"
							initial={{ opacity: 0, scale: 1.2 }}
							animate={{ opacity: 1, scale: 1 }}
							transition={{ duration: 1, delay: 0.3 }}
						/>
						<motion.span
							className="text-8xl md:text-[12rem] font-display font-light text-accent relative z-10 block leading-none tracking-tight"
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							transition={{ duration: 1, delay: 0.3 }}
						>
							404
						</motion.span>
					</motion.div>

					{/* Message with enhanced backdrop */}
					<div className="relative">
						<div className="absolute inset-0 bg-black/60 backdrop-blur-sm rounded-2xl" />
						<div className="relative p-8">
							<RandomAIMessage />
						</div>
					</div>

					{/* Action Button */}
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6, delay: 1 }}
						className="pt-4"
					>
						<Link
							href="/"
							className="group relative inline-flex items-center gap-3 px-8 py-4 bg-accent/10 hover:bg-accent/20 border-2 border-accent/20 hover:border-accent rounded-xl transition-all duration-500"
						>
							<span className="relative text-accent group-hover:text-white font-medium transition-colors duration-500">
								Return to Main Neural Hub
							</span>
							<svg
								className="w-5 h-5 text-accent group-hover:text-white transition-all duration-500 group-hover:translate-x-1"
								fill="none"
								stroke="currentColor"
								viewBox="0 0 24 24"
								aria-hidden="true"
							>
								<title>Return home arrow</title>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M17 8l4 4m0 0l-4 4m4-4H3"
								/>
							</svg>
							<div className="absolute inset-0 bg-gradient-to-r from-accent/0 via-accent/5 to-accent/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl" />
						</Link>
					</motion.div>
				</motion.div>
			</div>
		</div>
	);
}
