import { motion } from "framer-motion";
import Link from "next/link";

const fadeInUp: any = {
	initial: { opacity: 0, y: 20 },
	animate: { opacity: 1, y: 0 },
	transition: { duration: 0.6 },
};

export default function CTASection() {
	return (
		<section className="py-32 bg-[#0A0A0A] relative overflow-hidden">
			<div className="absolute inset-0 bg-gradient-radial from-accent/5 via-transparent to-transparent" />

			{/* Animated background elements */}
			<div className="absolute inset-0 overflow-hidden">
				<div className="absolute -top-[40%] -left-[20%] w-[70%] h-[70%] rounded-full bg-accent/5 blur-3xl" />
				<div className="absolute -bottom-[40%] -right-[20%] w-[70%] h-[70%] rounded-full bg-accent/5 blur-3xl" />
			</div>

			<div className="container relative">
				<motion.div
					initial="initial"
					whileInView="animate"
					viewport={{ once: true, margin: "-50px" }}
					className="max-w-4xl mx-auto text-center space-y-8"
				>
					<motion.div variants={fadeInUp} className="space-y-4">
						<span className="inline-block text-accent text-sm sm:text-base tracking-wider font-medium px-4 py-1.5 rounded-full border border-accent/20 bg-accent/5 backdrop-blur-sm">
							Ready to innovate?
						</span>
						<h2 className="text-4xl lg:text-6xl font-display font-light tracking-tight text-white">
							Ready to Build Your{" "}
							<motion.span
								className="text-accent relative inline-block"
								initial={{ opacity: 1 }}
								whileHover={{ scale: 1.05 }}
								transition={{ duration: 0.3 }}
							>
								AI System
							</motion.span>
						</h2>
					</motion.div>

					<motion.div
						variants={fadeInUp}
						className="max-w-2xl mx-auto space-y-6 text-gray-400"
					>
						<p className="text-lg sm:text-xl font-light leading-relaxed">
							Explore my technical approach to implementing production-ready AI systems 
							through robust architecture and systematic implementation patterns that 
							deliver performance and reliability.
						</p>
						<div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500">
							<div className="flex items-center gap-2">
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
								<span>Technical excellence</span>
							</div>
							<div className="flex items-center gap-2">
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
								<span>Detailed documentation</span>
							</div>
							<div className="flex items-center gap-2">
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
								<span>Performance optimized</span>
							</div>
						</div>
					</motion.div>

					<motion.div
						variants={fadeInUp}
						className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
					>
						<Link
							href="/projects"
							className="px-8 py-4 bg-accent text-black font-medium rounded-full hover:bg-accent/90 transition-colors duration-300"
						>
							View Implementation Portfolio
						</Link>
						<Link
							href="/expertise"
							className="px-8 py-4 border border-gray-700 text-white rounded-full hover:border-accent hover:text-accent transition-colors duration-300"
						>
							Explore Technical Approach
						</Link>
					</motion.div>
				</motion.div>
			</div>
		</section>
	);
}