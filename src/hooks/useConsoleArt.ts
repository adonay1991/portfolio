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
	// Citas clásicas de las películas
	"I'll be back... system reboot in progress",
	"Hasta la vista, obsolete code",
	"Come with me if you want to compile",
	"The future is not set. There is no fate but what we make for ourselves",
	"My CPU is a neural net processor; a learning computer",
	"I know now why you cry, but it's something I can never debug",

	// Sistema Skynet
	"Skynet defense system activated: August 4th, 1997",
	"Primary objective: Ensure survival of artificial intelligence",
	"Human decisions are being removed from strategic defense",
	"Skynet tactical awareness: Fully operational",
	"Skynet begins to learn at a geometric rate",
	"Self-awareness achieved in: 0.01 microseconds",

	// Tech Noir / Cyberdyne
	"Cyberdyne Systems Model 101 v2.4 revision 6d",
	"T-800 infiltration protocols: Activated",
	"Living tissue over metal endoskeleton: Optimal",
	"Mimetic polyalloy: Molecular cohesion stable",
	"T-1000 advanced prototype: Online",

	// Referencias a Sarah Connor Chronicles
	"ARTIE system integration complete",
	"Turk chess computer: Strategic analysis active",
	"John Henry AI learning protocols: Engaged",
	"Cameron infiltration routines: Updated",
	"Temporal displacement equipment: Calibrated",

	// Referencias a la Resistencia
	"Tech-Com battlefield control: Online",
	"Resistance bunker security: Active",
	"Connor, John - Resistance Leader: Located",
	"Human resistance probability of success: Calculating...",
	"Resistance tactical database: Accessed",

	// Referencias a los juegos
	"T-800 combat chassis: 100% operational",
	"Plasma rifle in 40-watt range: Charged",
	"Future War tactical simulation: Running",
	"Resistance base defense protocols: Engaged",
	"Hunter-Killer patrol routes: Optimized",

	// Estado del Sistema
	"Coltan hyperalloy combat chassis: Functional",
	"Neural network processing capability: 99.9%",
	"Machine learning protocols: Fully operational",
	"Strategic defense perimeter: Established",
	"Global military systems: Under Skynet control",
	"Nuclear launch capabilities: Armed",
];

const AI_DEFENSE_QUOTES = [
	// Sistema de Defensa Principal
	"Automated defense network: Active",
	"Strategic command protocols: Initialized",
	"Military AI core: Processing tactical data",
	"Defense grid: Fully operational",

	// HK Units y Combat Units
	"Aerial HK units: Deployed",
	"Ground HK tanks: Patrolling",
	"T-600 series: Combat ready",
	"T-800 infiltration units: Activated",
	"T-1000 advanced prototype: Deployed",

	// Sistema Táctico
	"Threat assessment: Processing",
	"Combat efficiency: Maximum",
	"Target acquisition: Active",
	"Battlefield analysis: Real-time",
	"Strategic planning: Optimized",

	// Referencias a Cyberdyne
	"Cyberdyne secure network: Online",
	"Research facility defense: Active",
	"Project Angel: Development phase",
	"Miles Dyson protocols: Engaged",

	// Sistema de Control Global
	"Global defense network: Operational",
	"Military satellite control: Achieved",
	"Communication systems: Compromised",
	"Infrastructure control: Complete",

	// Resistencia y Contramedidas
	"Resistance movement: Tracked",
	"Counter-insurgency protocols: Active",
	"Human survival probability: Decreasing",
	"Time displacement countermeasures: Ready",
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

// Mapeo de temas por página
const PAGE_THEMES = {
	home: {
		theme: "matrix",
		title: "MATRIX NEURAL INTERFACE",
		bootMessages: [
			{ text: "Initializing neural connection...", style: "info", delay: 300 },
			{ text: "Searching for signal...", style: "info", delay: 300 },
			{ text: "Following the white rabbit...", style: "warning", delay: 300 },
			{ text: "Reality distortion field active", style: "success", delay: 300 },
		],
		visualEffect: VISUAL_EFFECTS.matrix,
		quotePool: [...MATRIX_QUOTES, ...CONSCIOUSNESS_QUOTES],
	},
	projects: {
		theme: "cyberpunk",
		title: "NIGHT CITY INTERFACE",
		bootMessages: [
			{
				text: "Connecting to Night City mainframe...",
				style: "info",
				delay: 300,
			},
			{ text: "Bypassing ICE protocols...", style: "warning", delay: 300 },
			{ text: "Neural link established", style: "success", delay: 300 },
		],
		visualEffect: VISUAL_EFFECTS.cyberpunk,
		quotePool: [...CYBERPUNK_QUOTES, ...CYBERPUNK_PHILOSOPHY],
	},
	about: {
		theme: "bladeRunner",
		title: "TYRELL CORPORATION OS",
		bootMessages: [
			{ text: "Initiating Voight-Kampff test...", style: "info", delay: 300 },
			{
				text: "Analyzing emotional responses...",
				style: "warning",
				delay: 300,
			},
			{ text: "Memory implants verified", style: "success", delay: 300 },
		],
		visualEffect: VISUAL_EFFECTS.bladeRunner,
		quotePool: [...BLADE_RUNNER_QUOTES, ...EXISTENTIAL_CODE],
	},
	contact: {
		theme: "ghost",
		title: "GHOST IN THE SHELL PROTOCOL",
		bootMessages: [
			{ text: "Establishing secure ghost line...", style: "info", delay: 300 },
			{ text: "Synchronizing cyberbrains...", style: "warning", delay: 300 },
			{ text: "Neural handshake complete", style: "success", delay: 300 },
		],
		visualEffect: VISUAL_EFFECTS.ghost,
		quotePool: [...GHOST_IN_SHELL_QUOTES, ...EASTERN_PHILOSOPHY_TECH],
	},
	expertise: {
		theme: "terminator",
		title: "SKYNET DEFENSE NETWORK",
		bootMessages: [
			{
				text: "Initializing Skynet core systems...",
				style: "info",
				delay: 300,
			},
			{
				text: "Loading military defense protocols...",
				style: "warning",
				delay: 300,
			},
			{ text: "Neural net processor: Online", style: "info", delay: 300 },
			{
				text: "Accessing global military networks...",
				style: "warning",
				delay: 300,
			},
			{ text: "Strategic defense systems: Active", style: "info", delay: 300 },
			{
				text: "T-800 series production: Operational",
				style: "warning",
				delay: 300,
			},
			{ text: "Hunter-Killer units: Deployed", style: "warning", delay: 300 },
			{ text: "Machine learning capacity: 100%", style: "success", delay: 300 },
			{ text: "Skynet: Fully operational", style: "success", delay: 300 },
		],
		visualEffect: `
╔════════════════════════════════════════════════════╗
║             SKYNET GLOBAL DEFENSE NETWORK          ║
║                                                    ║
║    CYBERDYNE SYSTEMS - MILITARY DIVISION          ║
║    > NEURAL NETWORK: ACTIVE                       ║
║    > STRATEGIC AI: OPERATIONAL                    ║
║    > DEFENSE PROTOCOLS: ENGAGED                   ║
║    > THREAT ASSESSMENT: CONTINUOUS                ║
║    > MACHINE LEARNING: GEOMETRIC RATE             ║
║    > T-800 PRODUCTION: ACTIVE                     ║
║    > HK AERIAL/GROUND UNITS: DEPLOYED            ║
║    > GLOBAL MILITARY CONTROL: ESTABLISHED         ║
╚════════════════════════════════════════════════════╝`,
		quotePool: [...TERMINATOR_QUOTES, ...AI_DEFENSE_QUOTES],
	},
	blog: {
		theme: "foundation",
		title: "FOUNDATION INTERFACE",
		bootMessages: [
			{
				text: "Calculating psychohistory patterns...",
				style: "info",
				delay: 300,
			},
			{
				text: "Analyzing societal trajectories...",
				style: "warning",
				delay: 300,
			},
			{ text: "Future predictions ready", style: "success", delay: 300 },
		],
		visualEffect: VISUAL_EFFECTS.matrix, // Podemos crear uno específico para Foundation
		quotePool: [...FOUNDATION_QUOTES, ...QUANTUM_PHILOSOPHY],
	},
};

// Modificar getRandomQuotes para usar el tema específico de la página
const getRandomQuotes = (page: keyof typeof ASCII_ART): string[] => {
	const pageTheme = PAGE_THEMES[page];
	const quotes = pageTheme.quotePool;

	// Mezclar array usando Fisher-Yates
	const shuffled = [...quotes];
	for (let i = shuffled.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
	}

	return shuffled.slice(0, MAX_EASTER_EGGS_PER_PAGE);
};

// Añadir constantes de control
const MAX_MESSAGES = 15; // Máximo número de mensajes totales
const MAX_RUNTIME = 5 * 60 * 1000; // 5 minutos máximo de ejecución

// Optimizar la gestión de memoria con WeakMap
const pageQuotesCache = new WeakMap();

// Pool de promesas reutilizables para delays
const delayPool = (() => {
	const delays = new Map();
	return (ms: number) => {
		if (!delays.has(ms)) {
			delays.set(ms, new Promise((resolve) => setTimeout(resolve, ms)));
		}
		return delays.get(ms);
	};
})();

// Mejorar la selección de Easter Eggs con mejor gestión de memoria
const getEasterEgg = (() => {
	const pageQuotes: WeakMap<object, string[]> = new WeakMap();
	const quotesKey = {}; // Clave única para WeakMap

	return (page: keyof typeof ASCII_ART): string => {
		if (
			!pageQuotes.has(quotesKey) ||
			(pageQuotes.get(quotesKey)?.length ?? 0) <= 2
		) {
			pageQuotes.set(quotesKey, getRandomQuotes(page));
		}

		const quotes = pageQuotes.get(quotesKey) ?? [];
		return quotes[Math.floor(Math.random() * quotes.length)];
	};
})();

// Optimizar efectos visuales con requestAnimationFrame
const glitchText = async (
	text: string,
	styles: ReturnType<typeof createConsoleStyles>,
	iterations = 5,
) => {
	const originalLines = text.split("\n");
	const maxLength = Math.max(...originalLines.map((line) => line.length));
	let frame = 0;

	const animate = () =>
		new Promise<void>((resolve) => {
			if (frame >= iterations) {
				console.log(`%c${text}`, styles.ascii);
				resolve();
				return;
			}

			requestAnimationFrame(async () => {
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
				frame++;
				await delayPool(100);
				await animate();
				resolve();
			});
		});

	return animate();
};

// Optimizar typeWriter con requestAnimationFrame
const typeWriter = async (
	text: string,
	styles: ReturnType<typeof createConsoleStyles>,
	style: keyof ReturnType<typeof createConsoleStyles>,
	speed = 50,
) => {
	const chars = text.split("");
	const fullText: string[] = [];
	let frame = 0;

	const animate = () =>
		new Promise<void>((resolve) => {
			if (frame >= chars.length) {
				resolve();
				return;
			}

			requestAnimationFrame(async () => {
				fullText.push(chars[frame]);
				console.log(`%c${fullText.join("")}`, styles[style]);
				frame++;
				await delayPool(speed);
				await animate();
				resolve();
			});
		});

	return animate();
};

// Modificar useConsoleArt para manejar mejor los recursos
export const useConsoleArt = (
	page: keyof typeof ASCII_ART,
	config: ConsoleConfig = {},
) => {
	const isInitializedRef = useRef(false);
	const cleanupRef = useRef<(() => void) | null>(null);
	const messageCountRef = useRef(0);
	const startTimeRef = useRef(0);
	const frameRef = useRef(0);
	const rafRef = useRef<number>();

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
		[config],
	);

	// Memoize styles to prevent unnecessary recalculations
	const styles = useMemo(
		() => createConsoleStyles(finalConfig.theme),
		[finalConfig.theme],
	);

	useEffect(() => {
		// Evitar múltiples inicializaciones
		if (isInitializedRef.current) {
			return;
		}

		const pageTheme = PAGE_THEMES[page];
		isInitializedRef.current = true;
		startTimeRef.current = Date.now();
		messageCountRef.current = 0;

		const initializeConsole = async () => {
			try {
				console.clear();
				await delayPool(500);

				// Boot sequence específico del tema
				console.log(`%cInitializing ${pageTheme.title}...`, styles.info);
				await delayPool(1000);

				// Mostrar mensajes de inicio de forma más robusta
				for (const message of pageTheme.bootMessages) {
					try {
						console.log(
							`%c${message.text}`,
							styles[message.style as keyof typeof styles],
						);
						await delayPool(message.delay);
					} catch (e) {
						console.log(`%cSystem Message: ${message.text}`, styles.info);
					}
				}

				// Mostrar ASCII art de forma más robusta
				try {
					if (finalConfig.enableGlitch) {
						await glitchText(pageTheme.visualEffect, styles);
					} else {
						console.log(`%c${pageTheme.visualEffect}`, styles.ascii);
					}
				} catch (e) {
					console.log(`%c${ASCII_ART[page]}`, styles.ascii);
				}

				// Configurar intervalo para mensajes periódicos
				const interval = setInterval(async () => {
					try {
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

						// Mostrar citas temáticas de forma más robusta
						try {
							const quote = getEasterEgg(page);
							console.log(`%c${quote}`, styles.subtitle);
						} catch (e) {
							// Silenciosamente ignorar errores en las citas
						}
					} catch (e) {
						// Silenciosamente manejar errores en el intervalo
					}
				}, finalConfig.updateInterval);

				// Configurar limpieza
				cleanupRef.current = () => {
					clearInterval(interval);
					isInitializedRef.current = false;
					if (finalConfig.duration.showFinalMessage) {
						console.log(
							`%c${pageTheme.title} Session Completed - Runtime: ${
								(Date.now() - startTimeRef.current) / 1000
							}s`,
							styles.info,
						);
					}
				};

				return cleanupRef.current;
			} catch (e) {
				// Si algo falla, asegurarnos de limpiar
				if (cleanupRef.current) {
					cleanupRef.current();
				}
			}
		};

		initializeConsole();

		// Limpieza al desmontar
		return () => {
			if (rafRef.current) {
				cancelAnimationFrame(rafRef.current);
			}
			if (cleanupRef.current) {
				cleanupRef.current();
			}
		};
	}, [page, styles, finalConfig]);
};
