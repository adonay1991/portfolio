"use client";

import { highlight } from "sugar-high";
import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { CheckIcon, CopyIcon, TerminalIcon } from "lucide-react";

interface CodeBlockProps {
	children: string;
	className?: string;
	language?: string;
	showLineNumbers?: boolean;
	title?: string;
}

export function CodeBlock({
	children,
	className,
	language,
	showLineNumbers = true,
	title,
}: CodeBlockProps) {
	const codeRef = useRef<HTMLElement>(null);
	const [copied, setCopied] = useState(false);
	const [isHovered, setIsHovered] = useState(false);
	const lines = children.trim().split("\n");

	useEffect(() => {
		if (codeRef.current) {
			const highlightedCode = highlight(children);
			codeRef.current.innerHTML = highlightedCode;
		}
	}, [children]);

	const copyToClipboard = async () => {
		try {
			await navigator.clipboard.writeText(children);
			setCopied(true);
			setTimeout(() => setCopied(false), 2000);
		} catch (err) {
			console.error("Failed to copy code:", err);
		}
	};

	const generateLineKey = (lineNumber: number, content: string) => {
		return `line-${lineNumber}-${content.slice(0, 10).replace(/\s/g, "")}`;
	};

	return (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.5 }}
			className="relative w-full group my-8"
			onMouseEnter={() => setIsHovered(true)}
			onMouseLeave={() => setIsHovered(false)}
		>
			{/* Header with title and language */}
			<div className="absolute -top-3 left-4 right-4 flex items-center justify-between z-10">
				<div className="flex items-center gap-2">
					<div className="flex h-7 items-center rounded-t-lg bg-[#1a1a1a] px-3 border border-b-0 border-accent/10">
						<TerminalIcon className="mr-2 h-4 w-4 text-accent/70" />
						<span className="text-xs font-medium text-gray-400">
							{language?.toUpperCase() || "CODE"}
						</span>
					</div>
				</div>
			</div>

			{/* Copy button */}
			<AnimatePresence>
				{isHovered && (
					<motion.button
						initial={{ opacity: 0, scale: 0.9 }}
						animate={{ opacity: 1, scale: 1 }}
						exit={{ opacity: 0, scale: 0.9 }}
						className={cn(
							"absolute right-4 top-6 z-10",
							"rounded-md p-2 backdrop-blur-sm transition-all",
							"bg-accent/10 hover:bg-accent/20",
							"text-accent/70 hover:text-accent",
						)}
						onClick={copyToClipboard}
					>
						{copied ? (
							<CheckIcon className="h-4 w-4" />
						) : (
							<CopyIcon className="h-4 w-4" />
						)}
					</motion.button>
				)}
			</AnimatePresence>

			<pre
				className={cn(
					"w-full rounded-lg bg-[#1a1a1a] pt-6 pb-4 px-4 overflow-x-auto",
					"border border-accent/10 relative group transition-all duration-200",
					"hover:border-accent/20 hover:shadow-[0_0_30px_rgba(0,255,0,0.1)]",
					"scrollbar-thin scrollbar-track-transparent scrollbar-thumb-accent/20",
					"hover:scrollbar-thumb-accent/30",
					"min-w-0", // Prevent overflow
					className,
				)}
			>
				{/* Line numbers */}
				{showLineNumbers && (
					<div
						className={cn(
							"absolute left-0 top-0 bottom-0 w-[3.5rem]",
							"bg-black/20 flex flex-col items-center pt-6",
							"text-xs text-gray-500 select-none font-mono border-r border-accent/5",
						)}
					>
						{lines.map((line, i) => (
							<div
								key={generateLineKey(i + 1, line)}
								className={cn(
									"leading-6 w-full text-center",
									"hover:text-accent/50 transition-colors",
								)}
							>
								{i + 1}
							</div>
						))}
					</div>
				)}

				{/* Code content */}
				<code
					ref={codeRef}
					className={cn(
						"block text-sm font-mono leading-6",
						showLineNumbers ? "pl-16" : "pl-0", // Conditional padding based on line numbers
						"selection:bg-accent/20 selection:text-accent",
						"whitespace-pre",
					)}
				/>
			</pre>
		</motion.div>
	);
}
