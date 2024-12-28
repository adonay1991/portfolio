import Link from "next/link";
import { motion } from "framer-motion";

export default function Footer() {
	return (
		<footer className="bg-[#0A0A0A] py-24 relative">
			<div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
			<div className="container relative">
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
					<div className="space-y-6">
						<Link href="/" className="group relative inline-flex items-center">
							<span className="font-logo text-lg font-light tracking-tight text-accent transition-colors duration-300 ease-out">
								petruarakiss
							</span>
							<span className="absolute bottom-0 left-0 h-px w-0 bg-accent transition-all duration-300 ease-out group-hover:w-full" />
						</Link>
						<p className="text-gray-400 text-sm font-light max-w-xs">
							Building the next generation of intelligent systems with
							cutting-edge AI and cloud technologies.
						</p>
					</div>

					<div className="space-y-6">
						<h3 className="text-white font-display text-lg">Navigation</h3>
						<nav className="flex flex-col space-y-3">
							{[
								{ name: "Blog", href: "/blog" },
								{ name: "Expertise", href: "/expertise" },
								{ name: "Projects", href: "/projects" },
								{ name: "About", href: "/about" },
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
						<h3 className="text-white font-display text-lg">Newsletter</h3>
						<p className="text-gray-400 text-sm font-light">
							Subscribe to get insights on AI, ML, and cloud technologies.
						</p>
						<form className="flex flex-col space-y-3">
							<input
								type="email"
								placeholder="Enter your email"
								className="bg-white/5 border border-gray-800 rounded-lg px-4 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-accent transition-colors duration-300"
							/>
							<button
								type="submit"
								className="bg-accent/10 text-accent hover:bg-accent/20 rounded-lg px-4 py-2 text-sm transition-colors duration-300"
							>
								Subscribe
							</button>
						</form>
					</div>
				</div>

				<div className="mt-16 pt-8 border-t border-gray-800">
					<div className="flex flex-col md:flex-row justify-between items-center gap-4">
						<p className="text-gray-400 text-sm">
							© {new Date().getFullYear()} Petru Arakiss. All rights reserved.
						</p>
						<div className="flex items-center gap-6">
							<Link
								href="/privacy"
								className="text-gray-400 hover:text-accent transition-colors duration-300 text-sm"
							>
								Privacy Policy
							</Link>
							<Link
								href="/terms"
								className="text-gray-400 hover:text-accent transition-colors duration-300 text-sm"
							>
								Terms of Service
							</Link>
						</div>
					</div>
				</div>
			</div>
		</footer>
	);
}
