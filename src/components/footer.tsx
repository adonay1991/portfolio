import Link from "next/link";
import { motion } from "framer-motion";

export default function Footer() {
	return (
		<footer className="relative py-24">
			<div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-50" />
			<div className="container relative">
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
					<div className="space-y-6">
						<Link href="/" className="group relative inline-flex items-center">
							<span className="font-logo text-xl font-medium tracking-tight bg-gradient-to-r from-accent to-white bg-clip-text text-transparent hover:from-white hover:to-accent transition-all duration-500 ease-out">
								petruarakiss
							</span>
							<span className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-accent to-white transition-all duration-300 ease-out group-hover:w-full" />
						</Link>
						<p className="text-gray-400 text-sm font-light max-w-xs leading-relaxed">
							Bridging enterprise systems with advanced AI architectures.
							Specialized in multi-agent systems and RAG solutions since 2015.
						</p>
					</div>

					<div className="space-y-6">
						<h3 className="text-white font-display text-lg">Navigation</h3>
						<nav className="flex flex-col space-y-3">
							{[
								{ name: "Expertise", href: "/expertise" },
								{ name: "Projects", href: "/projects" },
								{ name: "About", href: "/about" },
								{ name: "Blog", href: "/blog" },
								{ name: "Contact", href: "/contact" },
							].map((item) => (
								<Link
									key={item.name}
									href={item.href}
									className="text-gray-400 hover:text-accent transition-colors duration-300 text-sm group relative w-fit"
								>
									<span>{item.name}</span>
									<span className="absolute bottom-0 left-0 h-px w-0 bg-accent transition-all duration-300 ease-out group-hover:w-full" />
								</Link>
							))}
						</nav>
					</div>

					<div className="space-y-6">
						<h3 className="text-white font-display text-lg">Connect</h3>
						<nav className="flex flex-col space-y-3">
							{[
								{ name: "LinkedIn", href: "https://linkedin.com" },
								{ name: "GitHub", href: "https://github.com" },
								{ name: "Twitter", href: "https://twitter.com" },
								{ name: "Email", href: "mailto:contact@petruarakiss.com" },
							].map((item) => (
								<Link
									key={item.name}
									href={item.href}
									className="text-gray-400 hover:text-accent transition-colors duration-300 text-sm group relative w-fit"
									target={item.href.startsWith("http") ? "_blank" : undefined}
									rel={
										item.href.startsWith("http")
											? "noopener noreferrer"
											: undefined
									}
								>
									<span>{item.name}</span>
									<span className="absolute bottom-0 left-0 h-px w-0 bg-accent transition-all duration-300 ease-out group-hover:w-full" />
								</Link>
							))}
						</nav>
					</div>

					<div className="space-y-6">
						<h3 className="text-white font-display text-lg">AI Insights</h3>
						<p className="text-gray-400 text-sm font-light leading-relaxed">
							Exploring the intersection of enterprise systems and AI
							innovation. From RAG architectures to multi-agent systems,
							discover practical insights for your AI journey.
						</p>
						<Link
							href="/blog"
							className="group inline-flex items-center gap-2 text-accent hover:text-white transition-colors duration-300"
						>
							<span className="text-sm">Read Latest Articles</span>
							<svg
								className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
								fill="none"
								stroke="currentColor"
								viewBox="0 0 24 24"
								aria-label="Arrow right"
							>
								<title>Arrow right</title>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M17 8l4 4m0 0l-4 4m4-4H3"
								/>
							</svg>
						</Link>
					</div>
				</div>

				<div className="mt-16 pt-8 border-t border-white/10">
					<div className="flex flex-col md:flex-row justify-between items-center gap-4">
						<p className="text-gray-400 text-sm">
							© {new Date().getFullYear()} Petru Arakiss. All rights reserved.
						</p>
						<div className="flex items-center gap-6">
							<Link
								href="/privacy"
								className="text-gray-400 hover:text-accent transition-colors duration-300 text-sm group relative"
							>
								<span>Privacy Policy</span>
								<span className="absolute bottom-0 left-0 h-px w-0 bg-accent transition-all duration-300 ease-out group-hover:w-full" />
							</Link>
							<Link
								href="/terms"
								className="text-gray-400 hover:text-accent transition-colors duration-300 text-sm group relative"
							>
								<span>Terms of Service</span>
								<span className="absolute bottom-0 left-0 h-px w-0 bg-accent transition-all duration-300 ease-out group-hover:w-full" />
							</Link>
						</div>
					</div>
				</div>
			</div>
		</footer>
	);
}
