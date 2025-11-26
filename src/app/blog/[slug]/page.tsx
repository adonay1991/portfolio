import { notFound } from "next/navigation";
import { BlogPost } from "./blog-post";
import { Metadata } from "next";

// Componente intermedio para manejar el contenido MDX
function MDXWrapper({ children }: { children: React.ReactNode }) {
	return children;
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const params = await props.params;
    try {
		const post = await import(`../../../../content/blog/${params.slug}.mdx`);
		const metadata = post.metadata;

		return {
			title: `${metadata.title} | Adonay Rodriguez Blog`,
			description: metadata.description,
			openGraph: {
				title: metadata.title,
				description: metadata.description,
				type: 'article',
				publishedTime: metadata.date,
				authors: ['Adonay Rodriguez'],
				tags: metadata.tags,
			},
			twitter: {
				card: 'summary_large_image',
				title: metadata.title,
				description: metadata.description,
			},
		};
	} catch {
		return {
			title: 'Blog Post Not Found | Adonay Rodriguez',
			description: 'The requested blog post could not be found.',
		};
	}
}

export default async function Page(props: { params: Promise<{ slug: string }> }) {
    const params = await props.params;
    try {
		const post = await import(`../../../../content/blog/${params.slug}.mdx`);
		const Content = post.default;

		return (
			<MDXWrapper>
				<BlogPost content={<Content />} frontmatter={post.metadata} />
			</MDXWrapper>
		);
	} catch (error) {
		notFound();
	}
}
