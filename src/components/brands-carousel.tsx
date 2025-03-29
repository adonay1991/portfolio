import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import BankinterLogo from "./bankinter";
import BBVALogo from "./bbva";
import GoogleLogo from "./google";
import DecathlonLogo from "./decathlon";
import ElCorteInglesLogo from "./elcorteingles";
import TelePizzaLogo from "./telepizza";
import SanytolLogo from "./sanytol";
import SantanderLogo from "./santander";
import SanitasLogo from "./sanitas";

interface Brand {
	name: string;
	logo: string | React.ComponentType<{ className?: string }>;
}

const brands: Brand[] = [
	{ name: "Google", logo: GoogleLogo },
	{ name: "BBVA", logo: BBVALogo },
	{ name: "Santander", logo: SantanderLogo },
	{ name: "Bankinter", logo: BankinterLogo },
	{ name: "Sanitas", logo: SanitasLogo },
	{ name: "El Corte Inglés", logo: ElCorteInglesLogo },
	{ name: "Decathlon", logo: DecathlonLogo },
	{ name: "Telepizza", logo: TelePizzaLogo },
	{ name: "Sanytol", logo: SanytolLogo },
];

export default function BrandsCarousel() {
	const containerRef = useRef<HTMLDivElement>(null);
	const { scrollYProgress } = useScroll({
		target: containerRef,
		offset: ["start end", "end start"],
	});

	const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
	const y = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [30, 0, 0, -30]);
	const scale = useTransform(
		scrollYProgress,
		[0, 0.2, 0.8, 1],
		[0.95, 1, 1, 0.95],
	);

	return (
		<motion.div
			ref={containerRef}
			style={{
				opacity,
				y,
				scale,
			}}
			className="w-full py-10 overflow-hidden bg-[#0A0A0A] relative"
		>
			<div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-[#0A0A0A] to-transparent z-10" />
			<div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-[#0A0A0A] to-transparent z-10" />

			<motion.div
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{ duration: 1 }}
				className="container relative"
			>
				<div className="text-center mb-8">
					<motion.p
						initial={{ opacity: 0, y: 10 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6 }}
						className="text-gray-500 text-[0.65rem] tracking-[0.2em] uppercase font-mono"
					>
						// Trusted by industry leaders
					</motion.p>
				</div>

				<div className="flex gap-16 items-center justify-center">
					<motion.div
						className="flex gap-16 items-center"
						animate={{
							x: [0, -1920],
						}}
						transition={{
							duration: 60,
							repeat: Number.POSITIVE_INFINITY,
							ease: "linear",
						}}
					>
						{[...brands, ...brands].map((brand, index) => (
							<motion.div
								key={`${brand.name}-${index}`}
								className="flex-shrink-0 group relative"
								whileHover={{
									scale: 1.05,
									filter: "brightness(1.2)",
								}}
								transition={{
									duration: 0.3,
									ease: [0.43, 0.13, 0.23, 0.96],
								}}
							>
								<div className="h-16 w-48 relative flex items-center justify-center">
									<motion.div
										className="absolute inset-0 bg-white/[0.02] rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300"
										whileHover={{
											backgroundColor: "rgba(255, 255, 255, 0.05)",
										}}
									/>
									<div className="relative flex flex-col items-center">
										{typeof brand.logo === "string" ? (
											<img
												src={brand.logo}
												alt={brand.name}
												className="h-10 w-auto max-w-[160px] opacity-50 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-105"
											/>
										) : (
											<brand.logo className="opacity-50 group-hover:opacity-100 transition-all duration-300 text-white transform group-hover:scale-105 h-10 w-auto max-w-[160px]" />
										)}
									</div>
								</div>
							</motion.div>
						))}
					</motion.div>
				</div>
			</motion.div>
		</motion.div>
	);
}