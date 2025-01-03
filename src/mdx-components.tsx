"use client";

import type { MDXComponents } from "mdx/types";

// This file is required to use MDX in `app` directory.
export function useMDXComponents(components: MDXComponents): MDXComponents {
	return {
		// Allows customizing built-in components, e.g. to add styling.
		h1: ({ children }) => <h1 className="text-4xl font-bold">{children}</h1>,
		h2: ({ children }) => <h2 className="text-3xl font-bold">{children}</h2>,
		p: ({ children }) => <p className="text-gray-400">{children}</p>,
		...components,
	};
}
