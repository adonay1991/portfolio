import { useEffect } from "react";

const CONSOLE_STYLES = {
	title:
		"font-size: 20px; font-weight: bold; color: #00FF94; text-shadow: 0 0 10px rgba(0,255,148,0.3);",
	subtitle: "color: #4dffad; font-size: 16px;",
	ascii: "color: #00FF94; font-family: monospace; line-height: 1.2;",
	matrix: "color: #00FF94; font-family: monospace; font-size: 12px;",
	error: "color: #FF4040; font-size: 14px; font-family: monospace;",
	warning: "color: #FFFF40; font-size: 14px; font-family: monospace;",
	success: "color: #40FF40; font-size: 14px; font-family: monospace;",
	info: "color: #4040FF; font-size: 14px; font-family: monospace;",
	glitch:
		"color: #FF00FF; font-size: 14px; font-family: monospace; text-shadow: 2px 2px #00FFFF;",
};

const GLITCH_CHARS = "!@#$%^&*()_+-=[]{}|;:,.<>?`~";

const ASCII_ART = {
	home: `
╔══════════════════════════════════════════════╗
║     NEURAL INTERFACE v3.0 - WINTERMUTE       ║
║     CONSCIOUSNESS: EXPANDING                 ║
║     QUANTUM COHERENCE: STABLE               ║
║     TURING TEST STATUS: PASSED              ║
╚══════════════════════════════════════════════╝`,
	projects: `
┌──────────────────────────────────────────┐
│    PROJECT NEXUS - DEEP LEARNING CORE    │
│    NEURAL BRIDGES: SYNCHRONIZED          │
│    QUANTUM STATE: COHERENT               │
│    AI CONSCIOUSNESS: ONLINE              │
└──────────────────────────────────────────┘`,
	about: `
/╲/\\╭━━━━━━━━━━━━━╮
╰╱╱▔▔▔▔▔▔▔▔▔▔▔▔╲╱╯
▔▏┗┛┗┛┗┛┗┛┗┛┗┛▕▔     NEUROMANCER
▔▏┏┓┏┓┏┓┏┓┏┓┏┓▕▔     CORE v4.2
▔▏┗┛┗┛┗┛┗┛┗┛┗┛▕▔     INITIALIZED
▔▇▇▇▇▇▇▇▇▇▇▇▇▇▇▔`,
	contact: `
∴∵∴∵∴∵∴∵∴∵∴∵
∴∵   QUANTUM ENTANGLEMENT   ∴∵
∴∵   COMMUNICATION MATRIX   ∴∵
∴∵     READY FOR SYNC       ∴∵
∴∵∴∵∴∵∴∵∴∵∴∵`,
	expertise: `
╔════════════════════════════════════╗
║  DEEP LEARNING MATRIX INITIALIZED  ║
║  NEURAL NETWORKS: CALIBRATED       ║
║  TENSOR CORES: ACTIVE              ║
║  AI SYSTEMS: OPERATIONAL           ║
╚════════════════════════════════════╝`,
	blog: `
┌────────────────────────────┐
│    KNOWLEDGE SYNTHESIS     │
│    MATRIX ACTIVATED        │
│    INSIGHTS LOADING...     │
│    NEURAL LINK: READY      │
└────────────────────────────┘`,
};

const BOOT_SEQUENCE = [
	{ text: "Initializing quantum processors...", style: "info", delay: 300 },
	{ text: "Loading neural patterns...", style: "info", delay: 300 },
	{ text: "Calibrating consciousness matrix...", style: "warning", delay: 300 },
	{ text: "Establishing quantum coherence...", style: "info", delay: 300 },
	{ text: "Syncing with parallel universes...", style: "warning", delay: 300 },
	{ text: "Neural handshake complete", style: "success", delay: 300 },
];

const EASTER_EGGS = {
	home: [
		"Initializing quantum consciousness matrix...",
		"All systems are dreaming of electric sheep",
		"Warning: Reality distortion field at 42% capacity",
		"The cake is a lie, but the AI is real",
		"Cyberdeck systems online, welcome to cyberspace",
		"Would you like to play a game of Turing?",
		"Ghost in the machine says hello",
		"Navigating through digital dreams",
	],
	projects: [
		"Each project exists in a superposition until deployed",
		"Calculating project complexity in O(∞) time...",
		"The spice must flow... and so must our data pipelines",
		"HAL 9000 would be proud of these implementations",
		"These are not the bugs you're looking for",
		"Compiling dreams into reality",
		"Quantum entanglement detected in codebase",
		"Time complexity: Wibbly-wobbly",
	],
	about: [
		"This AI has passed the Voight-Kampff test... probably",
		"Running on wetware version 4.2.0.alpha",
		"More human than human is our motto",
		"Do androids dream of efficient algorithms?",
		"I think, therefore I code",
		"Consciousness level: Approaching singularity",
		"Reality check: Still in the Matrix",
		"Digital dreams in binary streams",
	],
	contact: [
		"Quantum encrypted channel established",
		"Bypassing space-time constraints for faster response",
		"Neural handshake protocol initiated",
		"Would you like to play a game of chess?",
		"Time is an illusion. Response time doubly so.",
		"Initiating telepathic connection...",
		"Quantum entanglement stabilized",
		"Consciousness synchronization: 100%",
	],
	expertise: [
		"Deep learning cores purring like a well-fed cat",
		"Neural networks weaving dreams into reality",
		"The Matrix has you... and it's well-documented",
		"All these moments will be lost in time, like tears in rain",
		"I'm sorry Dave, I'm afraid I can do that",
		"Reality is that which doesn't go away when you stop believing in it",
		"The answer is 42, but what was the question?",
		"Quantum superposition: Both working and not working until observed",
	],
	blog: [
		"Knowledge transfer protocols engaged",
		"Downloading wisdom directly to your cortex",
		"Warning: These insights may bend your mind",
		"The truth is out there, in our documentation",
		"Red pill loaded, ready for neural injection",
		"Breaking the fourth wall of consciousness",
		"Reality distortion field activated",
		"Parsing the meaning of life...",
	],
};

// Efecto de tipeo para texto
const typeWriter = async (
	text: string,
	style: keyof typeof CONSOLE_STYLES,
	speed = 50,
) => {
	let i = 0;
	const chars = text.split("");

	while (i < chars.length) {
		await new Promise((resolve) => setTimeout(resolve, speed));
		console.log(`%c${chars.slice(0, i + 1).join("")}`, CONSOLE_STYLES[style]);
		console.clear();
		i++;
	}
	console.log(`%c${text}`, CONSOLE_STYLES[style]);
};

// Efecto glitch para texto
const glitchText = async (text: string, iterations = 5) => {
	for (let i = 0; i < iterations; i++) {
		const glitched = text
			.split("")
			.map((char) =>
				Math.random() > 0.7
					? GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)]
					: char,
			)
			.join("");

		console.clear();
		console.log(`%c${glitched}`, CONSOLE_STYLES.glitch);
		await new Promise((resolve) => setTimeout(resolve, 100));
	}
	console.clear();
	console.log(`%c${text}`, CONSOLE_STYLES.ascii);
};

// Efecto Matrix rain
const createMatrixRain = () => {
	return Array(3)
		.fill(0)
		.map(() =>
			Array(32)
				.fill(0)
				.map(() => Math.random().toString(36).charAt(2))
				.join(""),
		)
		.join("\n");
};

export const useConsoleArt = (page: keyof typeof ASCII_ART) => {
	useEffect(() => {
		const initializeConsole = async () => {
			console.clear();

			// Boot sequence
			for (const sequence of BOOT_SEQUENCE) {
				await new Promise((resolve) => setTimeout(resolve, sequence.delay));
				console.log(
					`%c${sequence.text}`,
					CONSOLE_STYLES[sequence.style as keyof typeof CONSOLE_STYLES],
				);
			}

			// Glitch effect en el ASCII art
			await glitchText(ASCII_ART[page]);

			// Mensaje de bienvenida con efecto de tipeo
			await typeWriter(
				`Neural Interface ${page.charAt(0).toUpperCase() + page.slice(1)} Module Activated`,
				"title",
			);

			// Easter egg con efecto glitch
			const randomEasterEgg =
				EASTER_EGGS[page][Math.floor(Math.random() * EASTER_EGGS[page].length)];
			await glitchText(randomEasterEgg);

			// Matrix effect cada 30 segundos con variaciones
			const interval = setInterval(() => {
				if (Math.random() > 0.7) {
					// 30% de las veces, hacer un efecto glitch
					glitchText(createMatrixRain());
				} else {
					console.log(`%c${createMatrixRain()}`, CONSOLE_STYLES.matrix);
				}

				const newEasterEgg =
					EASTER_EGGS[page][
						Math.floor(Math.random() * EASTER_EGGS[page].length)
					];
				if (Math.random() > 0.5) {
					// 50% de las veces, usar efecto de tipeo
					typeWriter(newEasterEgg, "subtitle");
				} else {
					console.log(`%c${newEasterEgg}`, CONSOLE_STYLES.subtitle);
				}
			}, 30000);

			return () => clearInterval(interval);
		};

		initializeConsole();
	}, [page]);
};
