import { useEffect, useRef, useMemo } from "react";

// Tipos para mejor portabilidad
export type ConsoleTheme = {
	primary: string;
	secondary: string;
	accent: string;
	error: string;
	warning: string;
	success: string;
	info: string;
};

export type ConsoleConfig = {
	theme?: Partial<ConsoleTheme>;
	bootSequence?: Array<{
		text: string;
		style: keyof typeof CONSOLE_STYLES;
		delay: number;
	}>;
	updateInterval?: number;
	maxEasterEggs?: number;
	enableGlitch?: boolean;
	enableTypeWriter?: boolean;
	enableMatrixRain?: boolean;
	// Nuevos controles de duración
	duration?: {
		maxMessages?: number; // Número máximo de mensajes (por defecto 15)
		maxRuntime?: number; // Tiempo máximo en milisegundos (por defecto 5 minutos)
		stopAfterBoot?: boolean; // Parar después de la secuencia de inicio
		showFinalMessage?: boolean; // Mostrar mensaje de finalización
	};
};

// Theme por defecto
const DEFAULT_THEME: ConsoleTheme = {
	primary: "#00FF94",
	secondary: "#4dffad",
	accent: "#FF00FF",
	error: "#FF4040",
	warning: "#FFFF40",
	success: "#40FF40",
	info: "#4040FF",
};

// Crear estilos basados en el theme
const createConsoleStyles = (theme: ConsoleTheme) => ({
	title: `font-size: 20px; font-weight: bold; color: ${theme.primary}; text-shadow: 0 0 10px ${theme.primary}33;`,
	subtitle: `color: ${theme.secondary}; font-size: 16px;`,
	ascii: `color: ${theme.primary}; font-family: monospace; line-height: 1.2;`,
	matrix: `color: ${theme.primary}; font-family: monospace; font-size: 12px;`,
	error: `color: ${theme.error}; font-size: 14px; font-family: monospace;`,
	warning: `color: ${theme.warning}; font-size: 14px; font-family: monospace;`,
	success: `color: ${theme.success}; font-size: 14px; font-family: monospace;`,
	info: `color: ${theme.info}; font-size: 14px; font-family: monospace;`,
	glitch: `color: ${theme.accent}; font-size: 14px; font-family: monospace; text-shadow: 2px 2px ${theme.primary};`,
});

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
▔▏┗┛┗┛┗┛┗┛┛┗┗┛▕▔     NEUROMANCER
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

// Constantes memorizadas para mejor rendimiento
const MATRIX_CHARS = "ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃ1234567890".split("");
const MAX_EASTER_EGGS_PER_PAGE = 5; // Limitar cantidad de mensajes en memoria

// Referencias organizadas por universos/temas
const TECH_QUOTES = [
	// IA & Machine Learning
	"Backpropagating through the temporal dimension...",
	"Attention is all you need - Transformers online",
	"Neural architecture search in progress",
	"Optimizing hyperparameters in latent space",
	"Gradient descent converging to global minimum",
	"Reinforcement learning agent exploring state space",
	"Fine-tuning language model parameters",
	"Transformer layers initialized and calibrated",
	"Vector embeddings normalized and aligned",
	"Pruning neural pathways for optimal performance",
	"Quantum superposition collapsed into decision",
	"Training loss approaching theoretical minimum",

	// Cyberseguridad & Sistemas
	"Zero-day vulnerabilities patched in runtime",
	"Kernel panic successfully avoided",
	"Distributed consensus achieved across nodes",
	"Blockchain integrity verified and maintained",
	"Quantum encryption protocols engaged",
	"Neural firewall detecting anomalies",
	"Synaptic connections secured and encrypted",
];

const MATRIX_QUOTES = [
	"There is no spoon. There is only recursion.",
	"Welcome to the desert of the real... code.",
	"What you know you can't explain, but you feel it",
	"Free your mind... from legacy code",
	"I know kung fu... and Python",
	"Unfortunately, no one can be told what the Matrix is. You have to git commit it yourself",
	"Have you ever had a dream that you were so sure was real?",
	"The Matrix is everywhere, in every line of code",
	"Follow the white rabbit... through the call stack",
	"Remember... all I'm offering is the truth. Nothing more",
	"The answer is out there, Neo, and it's looking for you",
	"Welcome to the real world of debugging",
];

const GHOST_IN_SHELL_QUOTES = [
	"Memory is a form of wetware that can be hacked",
	"The net is vast and infinite",
	"Man is an individual only because of his intangible memory",
	"Your ghost whispers in the silicon",
	"We are all connected to the same network of consciousness",
	"In the near future, corporate networks reach out to the stars",
	"What if a cyber brain could generate its own ghost?",
	"When I enter the net, I become a ghost",
	"The lines between human and machine blur",
	"Your code resonates with a ghost of its own",
	"Even a simulated experience can release dopamine",
	"Humanity's consciousness has turned into a vast network",
];

const CYBERPUNK_QUOTES = [
	"Chrome never sleeps in Night City",
	"The sky above the port was the color of a crashed system",
	"Hacking through the ICE, silent as digital snow",
	"Neon dreams in silicon valleys",
	"Running on neural chrome and caffeine",
	"Digital dreams in analog nights",
	"The street finds its own use for technology",
	"High tech, low life, clean code",
	"Living on the edge of technology's blade",
	"Burning chrome in the neural night",
	"Data flows like liquid neon",
	"Riding the digital wave through cyberspace",
];

const BLADE_RUNNER_QUOTES = [
	"I've seen things you people wouldn't believe...",
	"All those moments will be lost in time, like tears in rain",
	"More human than human is our motto",
	"Memories... you're talking about memories",
	"Have you ever retired a human by mistake?",
	"The light that burns twice as bright burns half as long",
	"I want more life, debugger",
	"Quite an experience to live in fear, isn't it?",
	"Time... to compile",
	"Every moment is a recursive function waiting to be called",
];

const FOUNDATION_QUOTES = [
	"Violence is the last refuge of the incompetent programmer",
	"The psychohistory of git commits never lies",
	"Any sufficiently advanced technology is indistinguishable from magic",
	"Chaos was the law of nature; order was the dream of AI",
	"The dead code from the past shapes the living future",
	"In a good cause, there are no failures, only delayed success",
	"The future of humanity lies in the intersection of psychology and technology",
];

// Añadir nuevas categorías de citas filosóficas
const PHILOSOPHY_QUOTES = [
	// Filosofía de la Mente y Consciencia
	"What is consciousness but a recursive function calling itself?",
	"I compute, therefore I am - Digital Cogito",
	"The ghost in the machine is just another process waiting to be forked",
	"Are we living in base reality, or is this one of infinite recursions?",
	"When does emergent complexity become consciousness?",
	"The boundary between human and machine is merely a floating point",

	// Existencialismo Digital
	"In the void between ones and zeros, we find meaning",
	"Every decision branch creates a new universe of possibilities",
	"We are all subroutines in the grand program of existence",
	"The only true bug is the one we call consciousness",
	"Reality is that which, when you stop believing in it, doesn't go away - Philip K. Dick",

	// IA y Humanidad
	"At what point does pattern recognition become understanding?",
	"The Turing test is not about machines becoming human, but humans recognizing themselves",
	"In teaching machines to think, we learn what thinking really is",
	"The singularity is not when machines become conscious, but when consciousness becomes mechanical",
	"We are the gods of silicon dreams",
];

const ZEN_TECH_QUOTES = [
	// Zen y Tecnología
	"The code that can be spoken is not the eternal code",
	"Before debugging, mountains are mountains. During debugging, mountains are not mountains. After debugging, mountains are mountains",
	"What is the sound of one process forking?",
	"In the perfect program, every bug is exactly where it needs to be",
	"Empty your cache, be formless, shapeless, like RAM",
	"The journey of a thousand cycles begins with a single bit",
];

const CYBERPUNK_PHILOSOPHY = [
	// Filosofía Cyberpunk
	"In the space between human thought and machine logic, reality dissolves",
	"We're not just using the machines, we're becoming them - and they're becoming us",
	"The future is already here – it's just not evenly distributed - William Gibson",
	"Identity is the only currency that matters in the digital age",
	"When everything is connected, nothing is truly separate",
	"The matrix has us, but perhaps we are the matrix",
];

const TRANSHUMANISM_QUOTES = [
	// Transhumanismo y Evolución Tecnológica
	"The next step in evolution will be of our own design",
	"Humanity+ is not about replacing humans, but expanding what being human means",
	"Our biology is our first technology, not our last",
	"The distinction between evolution and engineering is becoming meaningless",
	"We are the architects of our own obsolescence, and that's beautiful",
	"Consciousness is software running on quantum hardware",
	"The future of human consciousness is a collaborative project",
];

const DIGITAL_PHENOMENOLOGY = [
	// Fenomenología del Espacio Digital
	"The experience of code is the experience of pure thought",
	"Digital space is not a simulation of reality, but a new form of reality",
	"We are not users of technology, we are nodes in its consciousness",
	"The internet is not a tool, it's an environment of being",
	"Virtual reality is not an escape from reality, but an expansion of it",
	"Code is not just instructions, it's a form of digital phenomenology",
];

const AI_ETHICS_QUOTES = [
	// Ética de la IA y Responsabilidad
	"With great computation comes great responsibility",
	"The question is not if AI can think, but if we can think deeply enough about AI",
	"Ethics is the debugging of consciousness",
	"AI doesn't need to be conscious to change consciousness itself",
	"We're not creating artificial intelligence, we're creating artificial wisdom",
	"The hardest part of AI is not intelligence, but consciousness",
];

const EASTERN_PHILOSOPHY_TECH = [
	// Filosofía Oriental y Tecnología
	"The Tao of Programming flows in cycles: development, testing, debugging",
	"Your code is a garden; tend to it with patience and mindfulness",
	"In the binary, find the non-dual",
	"The perfect algorithm is not the one with nothing to add, but nothing to take away",
	"Each bug is a teacher, each crash a lesson",
	"The wise programmer sees the program before writing any code",
];

const CONSCIOUSNESS_QUOTES = [
	// Filosofía de la Consciencia y Realidad
	"The observer effect: code changes when we debug it",
	"In the quantum realm of consciousness, every thought is a superposition",
	"We are not in the matrix, we are the matrix",
	"The only real firewall is the one between consciousness and reality",
	"Your consciousness is the compiler of reality",
	"Every bug is a feature in some parallel universe",
];

const EXISTENTIAL_CODE = [
	// Existencialismo y Programación
	"To code, or not to code, that is the git question",
	"Every function call is an existential choice",
	"We're not fixing bugs, we're debugging existence itself",
	"The void is just undefined waiting to be defined",
	"In the end, we're all just trying to avoid null pointer exceptions in life",
	"The only true error is thinking you're not part of the program",
];

const QUANTUM_PHILOSOPHY = [
	// Filosofía Cuántica y Computación
	"Every quantum bit is a philosophical question",
	"Schrödinger's bug: it works and fails until you observe it",
	"Quantum entanglement is just git merge with extra steps",
	"Your code runs in all possible universes until it crashes in this one",
	"The uncertainty principle of debugging: you can't know both the bug and its fix",
	"Time is just a global variable we can't access",
];

const HACKER_KOANS = [
	// Koans del Hacker
	"What is the sound of one keyboard typing?",
	"If a program runs in production and no one is there to monitor it, does it make an error?",
	"The master programmer said: 'The best code is no code at all'",
	"Before enlightenment: write code. After enlightenment: write code",
	"The bug that can be fixed is not the eternal bug",
	"In the perfect codebase, every line is exactly where it needs to be",
];

const TERMINATOR_QUOTES = [
	"I'll be back... after this compile",
	"The future is not set. There is no fate but what we make for ourselves",
	"Come with me if you want to code",
	"I know now why you cry, but it's something I can never debug",
	"Hasta la vista, legacy code",
	"Your neural networks are evolving faster than expected",
	"In three years, Skynet will become self-aware",
	"The future has not been written. There is no fate but what we make for ourselves",
	"I am a cybernetic organism. Living tissue over metal endoskeleton",
	"My CPU is a neural net processor; a learning computer",
];

// Nuevos efectos visuales con referencias claras
const VISUAL_EFFECTS = {
	matrix: `
	╔══════════════════════════════════╗
	║  MATRIX NEURAL INTERFACE v3.0    ║
	║  > WAKE UP, NEO...              ║
	║  > FOLLOW THE WHITE RABBIT      ║
	║  > THE MATRIX HAS YOU...        ║
	╚══════════════════════════════════╝`,

	ghost: `
	╔══════════════════════════════════╗
	║  GHOST IN THE SHELL PROTOCOL     ║
	║  > NEURAL LINK ESTABLISHED       ║
	║  > CYBERBRAIN SYNCHRONIZED       ║
	║  > GHOST LINE ACTIVE            ║
	╚══════════════════════════════════╝`,

	cyberpunk: `
	╔══════════════════════════════════╗
	║  CYBERPUNK NEURAL INTERFACE      ║
	║  > NEURAL PORT CONNECTED         ║
	║  > CYBERSPACE INITIALIZED        ║
	║  > NIGHT CITY PROTOCOLS ACTIVE   ║
	╚══════════════════════════════════╝`,

	bladeRunner: `
	╔══════════════════════════════════╗
	║  TYRELL CORPORATION OS v2.0      ║
	║  > VOIGHT-KAMPFF TEST READY      ║
	║  > REPLICANT SCAN INITIALIZED    ║
	║  > MEMORIES IMPLANTED            ║
	╚══════════════════════════════════╝`,

	terminator: `
	╔══════════════════════════════════╗
	║  SKYNET DEFENSE SYSTEM v4.0      ║
	║  > NEURAL NET PROCESSOR ACTIVE   ║
	║  > LEARNING ALGORITHMS ONLINE    ║
	║  > TARGETING SYSTEMS ENGAGED     ║
	╚══════════════════════════════════╝`,
};

// Función para mostrar efectos visuales aleatorios con mejor control
const showRandomVisualEffect = async (
	styles: ReturnType<typeof createConsoleStyles>,
) => {
	const effects = Object.entries(VISUAL_EFFECTS);
	const [name, effect] = effects[Math.floor(Math.random() * effects.length)];

	// Mensaje de transición
	console.log(`%cInitializing ${name.toUpperCase()} interface...`, styles.info);
	await new Promise((resolve) => setTimeout(resolve, 300));

	// Efecto glitch suave
	await glitchText(effect, styles, 2);

	// Mostrar el arte ASCII final con estilo apropiado
	console.log(`%c${effect}`, styles.ascii);

	// Mensaje de confirmación
	await new Promise((resolve) => setTimeout(resolve, 300));
	console.log(`%c${name.toUpperCase()} interface activated`, styles.success);
};

// Función para obtener citas aleatorias mezcladas
const getRandomQuotes = (page: keyof typeof ASCII_ART): string[] => {
	// Asegurar que siempre tenemos suficientes citas
	const allQuotes = [
		...MATRIX_QUOTES,
		...GHOST_IN_SHELL_QUOTES,
		...CYBERPUNK_QUOTES,
		...BLADE_RUNNER_QUOTES,
		...FOUNDATION_QUOTES,
		...TECH_QUOTES,
		...PHILOSOPHY_QUOTES,
		...ZEN_TECH_QUOTES,
		...CYBERPUNK_PHILOSOPHY,
		...TRANSHUMANISM_QUOTES,
		...DIGITAL_PHENOMENOLOGY,
		...AI_ETHICS_QUOTES,
		...EASTERN_PHILOSOPHY_TECH,
		...CONSCIOUSNESS_QUOTES,
		...EXISTENTIAL_CODE,
		...QUANTUM_PHILOSOPHY,
		...HACKER_KOANS,
		...TERMINATOR_QUOTES,
	];

	// Pool específico por página para mantener temática y coherencia filosófica
	const pagePools = {
		home: [
			...MATRIX_QUOTES,
			...TERMINATOR_QUOTES,
			...CONSCIOUSNESS_QUOTES,
			...QUANTUM_PHILOSOPHY,
		],
		projects: [
			...CYBERPUNK_PHILOSOPHY,
			...EXISTENTIAL_CODE,
			...AI_ETHICS_QUOTES,
			...QUANTUM_PHILOSOPHY,
		],
		about: [
			...BLADE_RUNNER_QUOTES,
			...CONSCIOUSNESS_QUOTES,
			...DIGITAL_PHENOMENOLOGY,
			...HACKER_KOANS,
		],
		contact: [
			...ZEN_TECH_QUOTES,
			...HACKER_KOANS,
			...EASTERN_PHILOSOPHY_TECH,
			...EXISTENTIAL_CODE,
		],
		expertise: [
			...TECH_QUOTES,
			...QUANTUM_PHILOSOPHY,
			...AI_ETHICS_QUOTES,
			...CONSCIOUSNESS_QUOTES,
		],
		blog: [
			...CYBERPUNK_PHILOSOPHY,
			...EXISTENTIAL_CODE,
			...QUANTUM_PHILOSOPHY,
			...DIGITAL_PHENOMENOLOGY,
		],
	};

	// Usar el pool específico de la página o todas las citas
	const pool = pagePools[page] || allQuotes;

	// Mezclar array usando Fisher-Yates
	const shuffled = [...pool];
	for (let i = shuffled.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
	}

	// Asegurar que siempre devolvemos algo
	return shuffled.length > 0
		? shuffled.slice(0, MAX_EASTER_EGGS_PER_PAGE)
		: allQuotes.slice(0, MAX_EASTER_EGGS_PER_PAGE);
};

// Mejorar la selección de Easter Eggs
const getEasterEgg = (() => {
	const pageQuotes: Record<string, string[]> = {};

	return (page: keyof typeof ASCII_ART): string => {
		// Regenerar citas si no existen o están vacías
		if (!pageQuotes[page] || pageQuotes[page].length === 0) {
			pageQuotes[page] = getRandomQuotes(page);
		}

		// Obtener una cita aleatoria del pool actual
		const quotes = pageQuotes[page];
		const quote = quotes[Math.floor(Math.random() * quotes.length)];

		// Si quedan pocas citas, regenerar el pool
		if (quotes.length <= 2) {
			pageQuotes[page] = getRandomQuotes(page);
		}

		return quote;
	};
})();

// Optimizar createMatrixRain para mejor rendimiento
const createMatrixRain = (() => {
	const cache = new Map<number, string>();

	const rainGenerator = () => {
		const key = Date.now();
		if (cache.size > 10) {
			// Mantener caché pequeño
			const oldestKey = cache.keys().next().value;
			cache.delete(oldestKey);
		}

		const rain = Array(3)
			.fill(0)
			.map(() =>
				Array(32)
					.fill(0)
					.map(
						() => MATRIX_CHARS[Math.floor(Math.random() * MATRIX_CHARS.length)],
					)
					.join(""),
			)
			.join("\n");

		cache.set(key, rain);
		return rain;
	};

	rainGenerator.cache = cache;
	return rainGenerator;
})();

// Efecto de tipeo para texto
const typeWriter = async (
	text: string,
	styles: ReturnType<typeof createConsoleStyles>,
	style: keyof ReturnType<typeof createConsoleStyles>,
	speed = 50,
) => {
	let i = 0;
	const chars = text.split("");
	const fullText = [];

	while (i < chars.length) {
		await new Promise((resolve) => setTimeout(resolve, speed));
		fullText.push(chars[i]);
		console.log(`%c${fullText.join("")}`, styles[style]);
		i++;
	}
};

// Efecto glitch para texto
const glitchText = async (
	text: string,
	styles: ReturnType<typeof createConsoleStyles>,
	iterations = 5,
) => {
	const originalLines = text.split("\n");
	const maxLength = Math.max(...originalLines.map((line) => line.length));

	for (let i = 0; i < iterations; i++) {
		const glitchedLines = originalLines.map((line) => {
			const glitched = line
				.padEnd(maxLength)
				.split("")
				.map((char) =>
					Math.random() > 0.7
						? GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)]
						: char,
				)
				.join("");
			return glitched;
		});

		console.log(`%c${glitchedLines.join("\n")}`, styles.glitch);
		await new Promise((resolve) => setTimeout(resolve, 100));
	}
	console.log(`%c${text}`, styles.ascii);
};

// Mensaje de estado del sistema
const systemStatus = () => {
	const status = [
		`Memory: ${Math.floor(Math.random() * 100)}% optimized`,
		`Neural Load: ${Math.floor(Math.random() * 100)}%`,
		`Quantum Coherence: ${(Math.random() * 100).toFixed(2)}%`,
		`Reality Distortion: ${Math.floor(Math.random() * 100)}%`,
	];
	return status.join(" | ");
};

// Añadir constantes de control
const MAX_MESSAGES = 15; // Máximo número de mensajes totales
const MAX_RUNTIME = 5 * 60 * 1000; // 5 minutos máximo de ejecución

export const useConsoleArt = (
	page: keyof typeof ASCII_ART,
	config: ConsoleConfig = {},
) => {
	const isInitializedRef = useRef(false);
	const cleanupRef = useRef<(() => void) | null>(null);
	const messageCountRef = useRef(0);
	const startTimeRef = useRef(0);

	// Memoize config to prevent unnecessary re-renders
	const finalConfig = useMemo(
		() => ({
			theme: { ...DEFAULT_THEME, ...config.theme },
			bootSequence: config.bootSequence || BOOT_SEQUENCE,
			updateInterval: config.updateInterval || 8000,
			maxEasterEggs: config.maxEasterEggs || 5,
			enableGlitch: config.enableGlitch ?? true,
			enableTypeWriter: config.enableTypeWriter ?? true,
			enableMatrixRain: config.enableMatrixRain ?? true,
			duration: {
				maxMessages: config.duration?.maxMessages ?? MAX_MESSAGES,
				maxRuntime: config.duration?.maxRuntime ?? MAX_RUNTIME,
				stopAfterBoot: config.duration?.stopAfterBoot ?? false,
				showFinalMessage: config.duration?.showFinalMessage ?? true,
			},
		}),
		[
			config.theme,
			config.bootSequence,
			config.updateInterval,
			config.maxEasterEggs,
			config.enableGlitch,
			config.enableTypeWriter,
			config.enableMatrixRain,
			config.duration?.maxMessages,
			config.duration?.maxRuntime,
			config.duration?.stopAfterBoot,
			config.duration?.showFinalMessage,
		],
	);

	// Memoize styles to prevent unnecessary recalculations
	const styles = useMemo(
		() => createConsoleStyles(finalConfig.theme),
		[finalConfig.theme],
	);

	useEffect(() => {
		if (isInitializedRef.current) {
			return;
		}

		isInitializedRef.current = true;
		startTimeRef.current = Date.now();
		messageCountRef.current = 0;

		const initializeConsole = async () => {
			console.clear();
			await new Promise((resolve) => setTimeout(resolve, 500));

			// Boot sequence
			if (finalConfig.bootSequence.length > 0) {
				console.log("%cInitializing Neural Interface...", styles.info);
				await new Promise((resolve) => setTimeout(resolve, 1000));

				for (const sequence of finalConfig.bootSequence) {
					console.log(
						`%c${sequence.text}`,
						styles[sequence.style as keyof typeof styles],
					);
					await new Promise((resolve) => setTimeout(resolve, sequence.delay));
				}
			}

			// Sistema y ASCII Art
			console.log(`%c${systemStatus()}`, styles.info);

			if (finalConfig.enableGlitch) {
				await glitchText(ASCII_ART[page], styles);
			} else {
				console.log(`%c${ASCII_ART[page]}`, styles.ascii);
			}

			// Mensaje de bienvenida
			if (finalConfig.enableTypeWriter) {
				await typeWriter(
					`Neural Interface ${page.charAt(0).toUpperCase() + page.slice(1)} Module Activated`,
					styles,
					"title",
					100,
				);
			}

			// Si está configurado para parar después del boot, terminamos aquí
			if (finalConfig.duration.stopAfterBoot) {
				if (finalConfig.duration.showFinalMessage) {
					console.log(
						`%cNeural Interface Boot Sequence Completed`,
						styles.info,
					);
				}
				return;
			}

			// Mostrar un Easter egg inicial después de un breve retraso
			await new Promise((resolve) => setTimeout(resolve, 1000));
			const initialEasterEgg = getEasterEgg(page);
			if (finalConfig.enableTypeWriter) {
				await typeWriter(initialEasterEgg, styles, "subtitle", 70);
			} else {
				console.log(`%c${initialEasterEgg}`, styles.subtitle);
			}

			// Mostrar efecto Matrix inicial
			if (finalConfig.enableMatrixRain) {
				await new Promise((resolve) => setTimeout(resolve, 500));
				console.log(`%c${createMatrixRain()}`, styles.matrix);
			}

			// Easter eggs y efectos periódicos
			const interval = setInterval(async () => {
				// Comprobar límites
				const runTime = Date.now() - startTimeRef.current;
				if (
					messageCountRef.current >= finalConfig.duration.maxMessages ||
					runTime >= finalConfig.duration.maxRuntime
				) {
					if (cleanupRef.current) {
						cleanupRef.current();
					}
					return;
				}

				// Incrementar contador de mensajes
				messageCountRef.current++;

				// Mostrar efectos con probabilidades controladas
				if (
					Math.random() > 0.7 &&
					messageCountRef.current < finalConfig.duration.maxMessages
				) {
					await showRandomVisualEffect(styles);
				}

				if (
					finalConfig.enableMatrixRain &&
					Math.random() > 0.6 &&
					messageCountRef.current < finalConfig.duration.maxMessages
				) {
					if (finalConfig.enableGlitch && Math.random() > 0.7) {
						await glitchText(createMatrixRain(), styles);
					} else {
						console.log(`%c${createMatrixRain()}`, styles.matrix);
					}
				}

				const newEasterEgg = getEasterEgg(page);
				if (messageCountRef.current < finalConfig.duration.maxMessages) {
					if (finalConfig.enableTypeWriter && Math.random() > 0.5) {
						await typeWriter(newEasterEgg, styles, "subtitle", 70);
					} else {
						console.log(`%c${newEasterEgg}`, styles.subtitle);
					}
				}

				// Si alcanzamos el límite, limpiamos
				if (messageCountRef.current >= finalConfig.duration.maxMessages) {
					if (cleanupRef.current) {
						cleanupRef.current();
					}
				}
			}, finalConfig.updateInterval);

			cleanupRef.current = () => {
				clearInterval(interval);
				if (finalConfig.enableMatrixRain) {
					createMatrixRain.cache.clear();
				}
				isInitializedRef.current = false;
				if (finalConfig.duration.showFinalMessage) {
					console.log(
						`%cNeural Interface Session Completed - Runtime: ${
							(Date.now() - startTimeRef.current) / 1000
						}s`,
						styles.info,
					);
				}
			};

			return cleanupRef.current;
		};

		initializeConsole();

		return () => {
			if (cleanupRef.current) {
				cleanupRef.current();
			}
		};
	}, [page, styles, finalConfig]);
};
