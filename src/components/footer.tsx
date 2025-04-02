"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { useFooterContent } from "@/hooks/useSiteContent";

// Terminal with neovim simulation component
function TerminalEditor({ delay = 30, initialDelay = 500 }: { delay?: number; initialDelay?: number }) {
	const [displayedText, setDisplayedText] = useState("");
	const [displayedCommand, setDisplayedCommand] = useState("");
	const [cursorVisible, setCursorVisible] = useState(true);
	const [isTyping, setIsTyping] = useState(false);
	const [typingPhase, setTypingPhase] = useState(0);
	const containerRef = useRef<HTMLDivElement>(null);
	
	const philosophyText = `# My Engineering Philosophy

I approach AI engineering with a focus on robustness, scalability, and 
real-world utility. My philosophy is grounded in pragmatic implementation
over theoretical idealism, believing that even the most elegant architecture
must prove itself in production environments with real users and unpredictable data.

This perspective has been shaped by years of navigating the gap between 
AI demos and deployable systems.

// Key principles:
const principles = [
  "Robustness over complexity",
  "Monitoring is not optional",
  "Test with real-world data",
  "Build for production from day one"
];

export const motto = "Building systems that work in production, not just in demos.";`;

	const commandText = "nvim philosophy.md";
	
	// Start typing when component is visible
	useEffect(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				if (entries[0].isIntersecting && !isTyping) {
					setIsTyping(true);
				}
			},
			{ threshold: 0.1 }
		);
		
		if (containerRef.current) {
			observer.observe(containerRef.current);
		}
		
		return () => observer.disconnect();
	}, [isTyping]);
	
	// Type text effect
	useEffect(() => {
		if (!isTyping) return;
		
		let timeout: NodeJS.Timeout;
		
		// Type command first
		if (typingPhase === 0) {
			let currentIndex = 0;
			
			const typeCommand = () => {
				if (currentIndex <= commandText.length) {
					setDisplayedCommand(commandText.substring(0, currentIndex));
					currentIndex++;
					
					// Faster typing for command
					const commandDelay = 50 * (0.8 + Math.random() * 0.3);
					timeout = setTimeout(typeCommand, commandDelay);
				} else {
					// Move to next phase after command typing is done
					setTimeout(() => {
						setTypingPhase(1);
					}, 500); // Short pause before showing content
				}
			};
			
			// Start with initial delay
			timeout = setTimeout(typeCommand, initialDelay);
			
		// Type file content
		} else if (typingPhase === 1) {
			let currentIndex = 0;
			
			const typeContent = () => {
				if (currentIndex <= philosophyText.length) {
					setDisplayedText(philosophyText.substring(0, currentIndex));
					currentIndex++;
					
					// Random typing speed variation for realism
					const typingDelay = delay * (0.7 + Math.random() * 0.6);
					timeout = setTimeout(typeContent, typingDelay);
				}
			};
			
			timeout = setTimeout(typeContent, 100);
		}
		
		return () => clearTimeout(timeout);
	}, [delay, initialDelay, isTyping, typingPhase, commandText, philosophyText]);
	
	// Cursor blinking effect
	useEffect(() => {
		const cursorInterval = setInterval(() => {
			setCursorVisible((prev) => !prev);
		}, 530);
		
		return () => clearInterval(cursorInterval);
	}, []);
	
	// Line numbers for neovim
	const lineNumbers = philosophyText.split('\n').map((_, idx) => idx + 1);
	
	return (
		<div ref={containerRef} className="rounded-xl overflow-hidden border border-gray-800 w-full bg-gray-900/70">
			{/* Terminal header */}
			<div className="flex items-center justify-between px-4 py-2 bg-gray-800/70 border-b border-gray-700">
				<div className="flex items-center gap-1.5">
					<div className="w-3 h-3 rounded-full bg-red-500"></div>
					<div className="w-3 h-3 rounded-full bg-yellow-500"></div>
					<div className="w-3 h-3 rounded-full bg-green-500"></div>
				</div>
				<div className="font-mono text-xs text-gray-500">terminal ~ petru@arakiss.com</div>
				<div className="flex items-center gap-2">
					<div className="text-xs text-gray-500 bg-gray-700/50 px-2 py-0.5 rounded">bash</div>
				</div>
			</div>
			
			{/* Command input */}
			<div className="p-3 border-b border-gray-800/80 font-mono text-sm flex">
				<span className="text-green-400 mr-2">➜</span>
				<span className="text-accent mr-1">~</span>
				<span className="text-gray-300 mr-1">$</span>
				<span className="text-white">{displayedCommand}</span>
				{typingPhase === 0 && (
					<span className={`inline-block w-2 h-4 ml-0.5 bg-accent/70 ${cursorVisible ? 'opacity-100' : 'opacity-0'} transition-opacity duration-100`} />
				)}
			</div>
			
			{/* Neovim editor */}
			{typingPhase === 1 && (
				<div className="flex text-sm font-mono">
					{/* Line numbers */}
					<div className="py-3 px-2 bg-gray-800/60 text-right min-w-[3rem] select-none border-r border-gray-700/50">
						{displayedText.split('\n').map((_, idx) => (
							<div key={idx} className="text-gray-500 text-xs pr-1">{idx + 1}</div>
						))}
					</div>
					
					{/* Code content */}
					<div className="p-3 overflow-x-auto w-full relative">
						<pre className="text-gray-300 whitespace-pre">
							{displayedText}
							{typingPhase === 1 && (
								<span className={`inline-block w-2 h-4 ml-0.5 bg-accent/70 ${cursorVisible ? 'opacity-100' : 'opacity-0'} transition-opacity duration-100 absolute`} />
							)}
						</pre>
					</div>
				</div>
			)}
			
			{/* Status bar */}
			<div className="flex items-center justify-between px-3 py-1 bg-accent/80 text-xs font-mono text-black">
				<div className="flex items-center gap-3">
					<span className="font-semibold">NORMAL</span>
					<span>philosophy.md</span>
				</div>
				<div className="flex items-center gap-3">
					<span>markdown</span>
					<span>utf-8</span>
					<span>100%</span>
				</div>
			</div>
		</div>
	);
}

export default function Footer() {
	const footer = useFooterContent();
	const currentYear = new Date().getFullYear();

	return (
		<footer className="relative py-20 bg-[#0A0A0A]">
			<div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] to-transparent opacity-50" />
			
			{/* Terminal section */}
			<div className="container relative mb-12">
				<div className="max-w-4xl mx-auto">
					<motion.div
						initial={{ opacity: 0, y: 10 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.5 }}
					>
						<TerminalEditor 
							delay={12}
							initialDelay={800}
						/>
					</motion.div>
				</div>
			</div>
			
			{/* Links section */}
			<div className="container relative">
				<div className="pt-8 border-t border-gray-800">
					<div className="flex flex-col md:flex-row items-center justify-between gap-8">
						{/* Logo and social links */}
						<div className="flex items-center gap-x-6">
							<Link href="/" className="group relative inline-flex items-center">
								<span className="font-logo text-lg font-medium tracking-tight bg-gradient-to-r from-accent to-white bg-clip-text text-transparent hover:from-white hover:to-accent transition-all duration-500 ease-out">
									{footer.logo.text}
								</span>
								<span className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-accent to-white transition-all duration-300 ease-out group-hover:w-full" />
							</Link>
							
							<div className="h-6 border-l border-gray-700 hidden md:block"></div>
							
							<div className="flex items-center gap-4">
								{footer.connect.links.map((item) => (
									<Link
										key={item.name}
										href={item.href || "#"}
										className="text-gray-500 hover:text-accent transition-colors duration-300"
										target={item.href?.startsWith("http") ? "_blank" : undefined}
										rel={item.href?.startsWith("http") ? "noopener noreferrer" : undefined}
										aria-label={item.name}
									>
										{getSocialIcon(item.name)}
									</Link>
								))}
							</div>
						</div>
						
						{/* Quick links */}
						<div className="flex flex-wrap justify-center md:justify-end gap-6">
							{[...footer.navigation.links, ...footer.legal.links].map((item) => (
								<Link
									key={item.name}
									href={item.href || "#"}
									className="text-gray-400 text-sm hover:text-accent transition-colors duration-300"
								>
									{item.name}
								</Link>
							))}
						</div>
					</div>
					
					{/* Copyright */}
					<div className="mt-8 pt-4 border-t border-gray-800/50 text-center">
						<p className="text-gray-500 text-xs">
							© {currentYear} Petru Arakiss. All rights reserved.
						</p>
					</div>
				</div>
			</div>
		</footer>
	);
}

// Helper function to get social icons
function getSocialIcon(name: string) {
	switch (name.toLowerCase()) {
		case 'linkedin':
			return (
				<svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
					<path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
				</svg>
			);
		case 'github':
			return (
				<svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
					<path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
				</svg>
			);
		case 'twitter':
			return (
				<svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
					<path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.937 4.937 0 004.604 3.417 9.868 9.868 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.054 0 13.999-7.496 13.999-13.986 0-.209 0-.42-.015-.63a9.936 9.936 0 002.46-2.548l-.047-.02z" />
				</svg>
			);
		case 'email':
			return (
				<svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
					<path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z" />
					<path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z" />
				</svg>
			);
		default:
			return (
				<svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
					<path fillRule="evenodd" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c5.51 0 10-4.48 10-10S17.51 2 12 2zm6.605 4.61a8.502 8.502 0 011.93 5.314c-.281-.054-3.101-.629-5.943-.271-.065-.141-.12-.293-.184-.445a25.416 25.416 0 00-.564-1.236c3.145-1.28 4.577-3.124 4.761-3.362zM12 3.475c2.17 0 4.154.813 5.662 2.148-.152.216-1.443 1.941-4.48 3.08-1.399-2.57-2.95-4.675-3.189-5A8.687 8.687 0 0112 3.475zm-3.633.803a53.896 53.896 0 013.167 4.935c-3.992 1.063-7.517 1.04-7.896 1.04a8.581 8.581 0 014.729-5.975zM3.453 12.01v-.26c.37.01 4.512.065 8.775-1.215.25.477.477.965.694 1.453-.109.033-.228.065-.336.098-4.404 1.42-6.747 5.303-6.942 5.629a8.522 8.522 0 01-2.19-5.705zM12 20.547a8.482 8.482 0 01-5.239-1.8c.152-.315 1.888-3.656 6.703-5.337.022-.01.033-.01.054-.022a35.318 35.318 0 011.823 6.475 8.4 8.4 0 01-3.341.684zm4.761-1.465c-.086-.52-.542-3.015-1.659-6.084 2.679-.423 5.022.271 5.314.369a8.468 8.468 0 01-3.655 5.715z" clipRule="evenodd" />
				</svg>
			);
	}
}