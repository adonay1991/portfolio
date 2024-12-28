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
		},
		extend: {
			colors: {
				primary: "#0A0A0A",
				secondary: "#2D2D2D",
				accent: "#00FF94",
				"accent-dark": "#00CC78",
			},
			fontFamily: {
				sans: ["var(--font-instrument-sans)"],
				display: ["var(--font-space-grotesk)"],
				mono: ["var(--font-jetbrains-mono)"],
				logo: ["var(--font-outfit)"],
			},
			animation: {
				"gradient-x": "gradient-x 15s ease infinite",
				"gradient-y": "gradient-y 15s ease infinite",
				"gradient-xy": "gradient-xy 15s ease infinite",
				"text-shimmer": "text-shimmer 2.5s ease-out infinite alternate",
			},
			keyframes: {
				"gradient-y": {
					"0%, 100%": {
						"background-size": "400% 400%",
						"background-position": "center top",
					},
					"50%": {
						"background-size": "200% 200%",
						"background-position": "center center",
					},
				},
				"gradient-x": {
					"0%, 100%": {
						"background-size": "200% 200%",
						"background-position": "left center",
					},
					"50%": {
						"background-size": "200% 200%",
						"background-position": "right center",
					},
				},
				"gradient-xy": {
					"0%, 100%": {
						"background-size": "400% 400%",
						"background-position": "left center",
					},
					"50%": {
						"background-size": "200% 200%",
						"background-position": "right center",
					},
				},
				"text-shimmer": {
					"0%": {
						"background-position": "0% 50%",
					},
					"100%": {
						"background-position": "100% 50%",
					},
				},
			},
			letterSpacing: {
				tighter: "-0.05em",
				tight: "-0.025em",
				normal: "0",
				wide: "0.025em",
				wider: "0.05em",
				widest: "0.1em",
			},
		},
	},
	plugins: [require("@tailwindcss/typography")],
};
export default config;
