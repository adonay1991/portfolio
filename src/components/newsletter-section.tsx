import { motion } from "framer-motion";

export default function NewsletterSection() {
	return (
		<section className="py-24 bg-[#0A0A0A] relative overflow-hidden">
			<div className="absolute inset-0 bg-gradient-to-b from-transparent to-accent/5" />

			{/* Animated background elements */}
			<div className="absolute inset-0 overflow-hidden">
				<div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200%] aspect-square">
					<div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-accent/10 via-transparent to-transparent opacity-50" />
				</div>
			</div>

			<div className="container relative">
				<div className="max-w-4xl mx-auto text-center space-y-8">
					<span className="inline-block text-accent font-mono text-sm tracking-widest uppercase px-3 py-1 rounded-full border border-accent/20 bg-accent/5">
						Stay Updated
					</span>

					<div className="space-y-4">
						<h2 className="text-3xl lg:text-4xl font-display font-light text-white">
							AI Insights & Implementation Strategies
						</h2>
						<p className="text-gray-400 text-lg max-w-2xl mx-auto">
							Join tech leaders receiving monthly insights on AI architecture,
							practical implementation guides, and emerging patterns in
							enterprise AI systems.
						</p>
					</div>

					<div className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
						<input
							type="email"
							placeholder="your@email.com"
							className="flex-1 px-4 py-3 bg-white/5 border border-accent/20 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:border-accent/40 focus:ring-1 focus:ring-accent/40"
						/>
						<button
							type="button"
							className="px-6 py-3 bg-accent text-black font-medium rounded-lg hover:bg-accent/90 transition-colors duration-300"
						>
							Subscribe
						</button>
					</div>

					<div className="flex items-center justify-center gap-8 pt-4">
						<div className="flex items-center gap-2 text-sm text-gray-400">
							<svg
								className="w-4 h-4 text-accent"
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
								aria-hidden="true"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M5 13l4 4L19 7"
								/>
							</svg>
							<span>Monthly digest</span>
						</div>
						<div className="flex items-center gap-2 text-sm text-gray-400">
							<svg
								className="w-4 h-4 text-accent"
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
								aria-hidden="true"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M5 13l4 4L19 7"
								/>
							</svg>
							<span>Practical insights</span>
						</div>
						<div className="flex items-center gap-2 text-sm text-gray-400">
							<svg
								className="w-4 h-4 text-accent"
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
								aria-hidden="true"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M5 13l4 4L19 7"
								/>
							</svg>
							<span>No spam</span>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
