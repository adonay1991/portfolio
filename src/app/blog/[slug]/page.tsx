import { notFound } from "next/navigation";
import { BlogPost } from "./blog-post";

// Componente intermedio para manejar el contenido MDX
function MDXWrapper({ children }: { children: React.ReactNode }) {
	return children;
}

export default async function Page({ params }: { params: { slug: string } }) {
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
