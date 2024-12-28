"use client";

import {
	Space_Grotesk,
	Instrument_Sans,
	JetBrains_Mono,
	Outfit,
} from "next/font/google";
import "./globals.css";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import SmoothScroll from "@/components/smooth-scroll";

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
				<Navigation />
				<div className="min-h-screen bg-[#0A0A0A]">
					<main className="pt-48">{children}</main>
				</div>
				<Footer />
			</body>
		</html>
	);
}
