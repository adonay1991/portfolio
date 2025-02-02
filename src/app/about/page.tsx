import { Metadata } from "next";
import { AboutClient } from "./about-client";

export const metadata: Metadata = {
	title: "About Petru Arakiss | AI & Software Engineering Leader",
	description: "Learn about my 18+ years of expertise in AI systems, multi-agent architectures, and enterprise software development. Discover my journey and approach to building intelligent systems.",
	openGraph: {
		title: "About Petru Arakiss | AI & Software Engineering Leader",
		description: "Learn about my 18+ years of expertise in AI systems, multi-agent architectures, and enterprise software development. Discover my journey and approach to building intelligent systems.",
		type: "profile",
	},
};

export default function AboutPage() {
	return <AboutClient />;
}
