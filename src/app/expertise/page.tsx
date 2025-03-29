import { Metadata } from "next";
import { ExpertiseClient } from "./expertise-client";

export const metadata: Metadata = {
	title: "Technical AI Architecture & Implementation | Petru Arakiss",
	description: "Explore technical AI architecture patterns, implementation details and design strategies for production-grade AI systems with advanced diagrams and specifications.",
	openGraph: {
		title: "Technical AI Architecture & Implementation | Petru Arakiss",
		description: "Explore technical AI architecture patterns, implementation details and design strategies for production-grade AI systems with advanced diagrams and specifications.",
		type: "website",
	},
};

export default function ExpertisePage() {
	return <ExpertiseClient />;
}
