"use client";

import {
	Space_Grotesk,
	Instrument_Sans,
	JetBrains_Mono,
	Outfit,
} from "next/font/google";
import "./globals.css";
import MobileMenu from "@/components/MobileMenu";
import SmoothScroll from "@/components/SmoothScroll";

const spaceGrotesk = Space_Grotesk({
	subsets: ["latin"],
	display: "swap",
	variable: "--font-space-grotesk",
});

const instrumentSans = Instrument_Sans({
	subsets: ["latin"],
	display: "swap",
	variable: "--font-instrument-sans",
});

const jetbrainsMono = JetBrains_Mono({
	subsets: ["latin"],
	display: "swap",
	variable: "--font-jetbrains-mono",
});

const outfit = Outfit({
	subsets: ["latin"],
	display: "swap",
	variable: "--font-outfit",
	weight: ["300", "400", "500", "600"],
});

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html
			lang="en"
			className={`${spaceGrotesk.variable} ${instrumentSans.variable} ${jetbrainsMono.variable} ${outfit.variable}`}
		>
			<body className="bg-primary font-sans">
				<SmoothScroll />
				<nav className="fixed w-full z-50 bg-primary/80 backdrop-blur-sm">
					<div className="w-full max-w-screen-xl mx-auto px-8 md:px-12 lg:px-24">
						<div className="flex justify-between items-center h-24">
							<a href="/" className="group relative flex items-center">
								<span className="font-logo text-lg font-light tracking-tight text-accent transition-all duration-500 ease-out">
									petruarakiss
								</span>
								<span className="absolute bottom-0 left-0 h-px w-0 bg-accent transition-all duration-500 ease-out group-hover:w-full" />
							</a>
							<div className="hidden md:flex items-center space-x-16">
								{["About", "Expertise", "Projects", "Contact"].map((item) => (
									<a
										key={item}
										href={`#${item.toLowerCase()}`}
										className="group relative py-2"
									>
										<span className="relative z-10 text-sm font-medium text-white transition-colors duration-300 ease-out group-hover:text-accent">
											{item}
										</span>
										<span className="absolute bottom-0 left-0 h-px w-0 bg-accent transition-all duration-300 ease-out group-hover:w-full" />
									</a>
								))}
							</div>
							<MobileMenu />
						</div>
					</div>
				</nav>

				{children}

				<footer className="bg-secondary py-12">
					<div className="w-full max-w-screen-xl mx-auto px-8 md:px-12 lg:px-24">
						<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
							<div>
								<span className="font-logo text-lg font-light tracking-tight text-accent block mb-4">
									petruarakiss
								</span>
								<p className="text-gray-400 font-light">
									Building the next generation of intelligent systems
								</p>
							</div>
							<div>
								<h4 className="text-white font-medium mb-4 tracking-wide">
									Connect
								</h4>
								<ul className="space-y-2">
									<li>
										<a
											href="https://linkedin.com/in/petruarakiss"
											className="group relative inline-block text-gray-400 hover:text-accent transition-colors font-light"
										>
											<span>LinkedIn</span>
											<span className="absolute bottom-0 left-0 h-px w-0 bg-accent transition-all duration-300 ease-out group-hover:w-full" />
										</a>
									</li>
									<li>
										<a
											href="mailto:petruarakiss@gmail.com"
											className="group relative inline-block text-gray-400 hover:text-accent transition-colors font-light"
										>
											<span>Email</span>
											<span className="absolute bottom-0 left-0 h-px w-0 bg-accent transition-all duration-300 ease-out group-hover:w-full" />
										</a>
									</li>
								</ul>
							</div>
						</div>
						<div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
							<p className="font-light">
								&copy; {new Date().getFullYear()} Petru Arakiss. All rights
								reserved.
							</p>
						</div>
					</div>
				</footer>
			</body>
		</html>
	);
}
