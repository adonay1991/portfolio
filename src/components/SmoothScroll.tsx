"use client";

import { useEffect } from "react";

export default function SmoothScroll() {
	useEffect(() => {
		const handleAnchorClick = (e: MouseEvent) => {
			const target = e.target as HTMLElement;
			const href = target.closest("a")?.getAttribute("href");

			if (href?.startsWith("#")) {
				e.preventDefault();
				const element = document.querySelector(href);
				if (element) {
					element.scrollIntoView({
						behavior: "smooth",
						block: "start",
					});
				}
			}
		};

		document.addEventListener("click", handleAnchorClick);
		return () => document.removeEventListener("click", handleAnchorClick);
	}, []);

	return null;
}
