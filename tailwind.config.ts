import type { Config } from "tailwindcss";

const config: Config = {
	content: [
		"./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/components/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/app/**/*.{js,ts,jsx,tsx,mdx}",
	],
	theme: {
		container: {
			center: true,
			padding: {
				DEFAULT: "1rem",
				sm: "2rem",
				lg: "4rem",
				xl: "5rem",
				"2xl": "6rem",
			},
			screens: {
				sm: "640px",
				md: "768px",
				lg: "1024px",
				xl: "1280px",
				"2xl": "1536px",
			},
		},
		extend: {
			colors: {
				accent: "#00FF94",
				secondary: "#1B1B1B",
			},
			fontFamily: {
				sans: ["var(--font-instrument-sans)"],
				display: ["var(--font-space-grotesk)"],
				mono: ["var(--font-jetbrains-mono)"],
				logo: ["var(--font-outfit)"],
			},
		},
	},
	plugins: [],
};

export default config;
