import { Metadata } from "next";
import { ProjectsClient } from "./projects-client";

export const metadata: Metadata = {
	title: "AI & Software Engineering Projects | Adonay Rodriguez",
	description: "Explore my portfolio of enterprise AI projects, featuring multi-agent architectures, advanced RAG implementations, and scalable software solutions.",
	openGraph: {
		title: "AI & Software Engineering Projects | Adonay Rodriguez",
		description: "Explore my portfolio of enterprise AI projects, featuring multi-agent architectures, advanced RAG implementations, and scalable software solutions.",
		type: "website",
	},
};

export default function ProjectsPage() {
	return <ProjectsClient />;
}
