import { Metadata } from "next";
import { ExpertiseClient } from "./expertise-client";

export const metadata: Metadata = {
	title: "Frontend Architecture & Technical Expertise | Adonay Rodriguez",
	description: "Explore scalable frontend architectures, modern web development strategies, and engineering leadership principles.",
	openGraph: {
		title: "Frontend Architecture & Technical Expertise | Adonay Rodriguez",
		description: "Explore scalable frontend architectures, modern web development strategies, and engineering leadership principles.",
		type: "website",
	},
};

export default function ExpertisePage() {
	return <ExpertiseClient />;
}
