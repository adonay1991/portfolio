import { motion } from "framer-motion";
import Link from "next/link";

const fadeInUp = {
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
						<span className="text-accent text-sm sm:text-base uppercase tracking-wider font-medium">
							Let's Build Something Impactful
						</span>
						<h2 className="text-4xl lg:text-6xl font-display font-light tracking-tight text-white">
							Transform Your AI Vision into{" "}
							<motion.span
								className="text-accent relative inline-block"
								initial={{ opacity: 1 }}
								whileHover={{ scale: 1.05 }}
								transition={{ duration: 0.3 }}
							>
								Production Reality
							</motion.span>
						</h2>
					</motion.div>

					<motion.div
						variants={fadeInUp}
						className="max-w-2xl mx-auto space-y-6 text-gray-400"
					>
						<p className="text-lg sm:text-xl font-light leading-relaxed">
							From concept to deployment, I help tech leaders build scalable AI
							systems that deliver measurable business impact.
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
								<span>Production-ready systems</span>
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
								<span>Enterprise scalability</span>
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
								<span>Measurable results</span>
							</div>
						</div>
					</motion.div>

					<motion.div
						variants={fadeInUp}
						className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
					>
						<Link
							href="/contact"
							className="px-8 py-4 bg-accent text-black font-medium rounded-full hover:bg-accent/90 transition-colors duration-300"
						>
							Schedule a Technical Consultation
						</Link>
						<Link
							href="/projects"
							className="px-8 py-4 border border-gray-700 text-white rounded-full hover:border-accent hover:text-accent transition-colors duration-300"
						>
							View Case Studies
						</Link>
					</motion.div>
				</motion.div>
			</div>
		</section>
	);
}
