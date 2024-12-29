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
					<motion.h2
						variants={fadeInUp}
						className="text-4xl lg:text-6xl font-display font-light tracking-tight text-white"
					>
						Ready to Build Something{" "}
						<span className="text-accent">Extraordinary?</span>
					</motion.h2>

					<motion.p
						variants={fadeInUp}
						className="text-lg text-gray-400 font-light max-w-2xl mx-auto"
					>
						Let's collaborate to create intelligent systems that push the
						boundaries of what's possible with AI and modern technology.
					</motion.p>

					<motion.div
						variants={fadeInUp}
						className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8"
					>
						<Link
							href="/contact"
							className="px-8 py-4 bg-accent text-black font-medium rounded-lg hover:bg-accent/90 transition-colors duration-300 group relative overflow-hidden"
						>
							<span className="relative z-10">Start a Project</span>
							<div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
						</Link>
						<Link
							href="/expertise"
							className="px-8 py-4 border border-accent/20 text-accent rounded-lg hover:bg-accent/10 transition-colors duration-300"
						>
							Explore Services
						</Link>
					</motion.div>
				</motion.div>
			</div>
		</section>
	);
}
