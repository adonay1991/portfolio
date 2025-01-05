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
		<div className="relative min-h-screen overflow-hidden bg-[#0A0A0A] flex items-center justify-center">
			{/* Background Vignette */}
			<div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/70 pointer-events-none z-10" />

			{/* 3D Animation - centrado y escalado */}
			<div className="absolute inset-0 flex items-center justify-center">
				<div className="w-full h-full scale-110">
					{mounted && (
						<Canvas
							camera={{ position: [0, 0, 5], fov: 75 }}
							style={{ background: "transparent", cursor: "crosshair" }}
						>
							<ErrorParticles />
						</Canvas>
					)}
				</div>
			</div>

			{/* Content - centrado y simplificado */}
			<div className="relative z-50 container flex flex-col items-center justify-center text-center">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6 }}
					className="max-w-2xl mx-auto space-y-10"
				>
					{/* Error Code */}
					<motion.div
						initial={{ opacity: 0, scale: 0.8 }}
						animate={{ opacity: 1, scale: 1 }}
						transition={{ duration: 0.8, delay: 0.2 }}
						className="relative inline-block"
					>
						<motion.div
							className="absolute inset-0 blur-[120px] bg-accent/30 rounded-full"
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

					{/* Message */}
					<div className="relative">
						<div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/30 backdrop-blur-sm rounded-2xl" />
						<div className="relative px-8 py-6">
							<RandomAIMessage />
						</div>
					</div>

					{/* Action Button */}
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6, delay: 1 }}
					>
						<Link
							href="/"
							className="group inline-flex items-center gap-3 px-6 py-3 bg-accent/15 hover:bg-accent/25 border border-accent/30 hover:border-accent/70 rounded-xl transition-all duration-500 backdrop-blur-md"
						>
							<span className="text-accent group-hover:text-accent font-medium transition-colors duration-500">
								Return to Main Neural Hub
							</span>
							<svg
								className="w-5 h-5 text-accent group-hover:text-accent transition-all duration-500 group-hover:translate-x-1"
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
						</Link>
					</motion.div>
				</motion.div>
			</div>
		</div>
	);
}
