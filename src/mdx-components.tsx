import { CodeBlock } from "@/components/ui/code-block";
import type { MDXComponents } from "mdx/types";

export function useMDXComponents(components: MDXComponents): MDXComponents {
	return {
		...components,
		h1: () => null,
		code: ({ children, className }) => {
			const language = className?.replace("language-", "");
			return (
				<CodeBlock language={language} className={className}>
					{children as string}
				</CodeBlock>
			);
		},
	};
}
