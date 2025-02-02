import { Metadata } from "next";
import { ExpertiseClient } from "./expertise-client";

export const metadata: Metadata = {
	title: "AI & Software Engineering Expertise | Petru Arakiss",
	description: "Specialized expertise in enterprise AI solutions, multi-agent architectures, and advanced RAG implementations. Learn about my approach to building scalable, production-ready AI systems.",
	openGraph: {
		title: "AI & Software Engineering Expertise | Petru Arakiss",
		description: "Specialized expertise in enterprise AI solutions, multi-agent architectures, and advanced RAG implementations. Learn about my approach to building scalable, production-ready AI systems.",
		type: "website",
	},
};

export default function ExpertisePage() {
	return <ExpertiseClient />;
}
