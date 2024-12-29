import { motion } from "framer-motion";

interface Brand {
	name: string;
	logo: string;
}

const brands: Brand[] = [
	{ name: "Bankinter", logo: "/brands/bankinter.svg" },
	{ name: "BBVA", logo: "/brands/bbva.svg" },
	{ name: "Decathlon", logo: "/brands/decathlon.svg" },
	{ name: "El Corte Inglés", logo: "/brands/elcorteingles.svg" },
	{ name: "Google", logo: "/brands/google.svg" },
	{ name: "Pullmantur", logo: "/brands/pullmantur.svg" },
	{ name: "Telepizza", logo: "/brands/telepizza.svg" },
	{ name: "Sanitol", logo: "/brands/sanitol.svg" },
];

export default function BrandsCarousel() {
	return (
		<div className="w-full py-16 overflow-hidden bg-[#0A0A0A]">
			<motion.div
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{ duration: 1 }}
				className="container relative"
			>
				{/* Gradient overlays */}
				<div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-[#0A0A0A] to-transparent z-10" />
				<div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-[#0A0A0A] to-transparent z-10" />

				<div className="text-center mb-8">
					<motion.p
						initial={{ opacity: 0, y: 10 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6 }}
						className="text-gray-500 text-xs tracking-widest uppercase"
					>
						Trusted by industry leaders
					</motion.p>
				</div>

				<div className="flex gap-12 items-center justify-center">
					<motion.div
						className="flex gap-12 items-center"
						animate={{
							x: [0, -1920],
						}}
						transition={{
							duration: 50,
							repeat: Number.POSITIVE_INFINITY,
							ease: "linear",
						}}
					>
						{[...brands, ...brands].map((brand, index) => (
							<motion.div
								key={`${brand.name}-${index}`}
								className="flex-shrink-0 group"
								whileHover={{ scale: 1.02 }}
								transition={{ duration: 0.2 }}
							>
								<div className="h-10 w-36 relative flex items-center justify-center">
									<div className="absolute inset-0 bg-white/5 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
									<span className="text-gray-600 text-sm font-light tracking-wide group-hover:text-accent/80 transition-colors duration-300">
										{brand.name}
									</span>
								</div>
							</motion.div>
						))}
					</motion.div>
				</div>
			</motion.div>
		</div>
	);
}
