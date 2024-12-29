import { motion } from "framer-motion";
import BankinterLogo from "./bankinter";
import BBVALogo from "./bbva";
import GoogleLogo from "./google";
import DecathlonLogo from "./decathlon";
import ElCorteInglesLogo from "./elcorteingles";

interface Brand {
	name: string;
	logo: string | React.ComponentType<{ className?: string }>;
}

const brands: Brand[] = [
	{ name: "Bankinter", logo: BankinterLogo },
	{ name: "BBVA", logo: BBVALogo },
	{ name: "Decathlon", logo: DecathlonLogo },
	{ name: "El Corte Inglés", logo: ElCorteInglesLogo },
	{ name: "Google", logo: GoogleLogo },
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
				<div className="text-center mb-8">
					<motion.p
						initial={{ opacity: 0, y: 10 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6 }}
						className="text-gray-500 text-[0.65rem] tracking-[0.2em] uppercase"
					>
						Trusted by industry leaders
					</motion.p>
				</div>

				<div className="flex gap-16 items-center justify-center">
					<motion.div
						className="flex gap-16 items-center"
						animate={{
							x: [0, -1920],
						}}
						transition={{
							duration: 45,
							repeat: Number.POSITIVE_INFINITY,
							ease: "linear",
						}}
					>
						{[...brands, ...brands].map((brand, index) => (
							<motion.div
								key={`${brand.name}-${index}`}
								className="flex-shrink-0 group relative"
								whileHover={{ scale: 1.05 }}
								transition={{ duration: 0.2 }}
							>
								<div className="h-12 w-40 relative flex items-center justify-center">
									<div className="absolute inset-0 bg-white/[0.02] rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300" />
									<div className="relative flex flex-col items-center">
										{typeof brand.logo === "string" ? (
											<img
												src={brand.logo}
												alt={brand.name}
												className="h-5 w-auto opacity-50 group-hover:opacity-100 transition-opacity duration-300"
											/>
										) : (
											<brand.logo
												className={`opacity-50 group-hover:opacity-100 transition-opacity duration-300 text-white ${
													brand.name === "El Corte Inglés"
														? "h-6 w-[180px]"
														: "h-5 w-auto max-w-[120px]"
												}`}
											/>
										)}
									</div>
								</div>
							</motion.div>
						))}
					</motion.div>
				</div>
			</motion.div>
		</div>
	);
}
