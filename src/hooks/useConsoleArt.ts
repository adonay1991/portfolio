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
	// Ambiente y Atmósfera
	"Chrome never sleeps in Night City",
	"The sky above was the color of a neural network, tuned to a dead channel",
	"Neon dreams in silicon valleys",
	"Data flows like liquid neon through chrome veins",
	"Running on neural chrome and synthetic caffeine",

	// Corporaciones y Poder
	"Arasaka's shadows loom over every netrun",
	"Militech's firewalls aren't built for what we're about to do",
	"In Night City, reputation is more valuable than eurodollars",
	"Corps have their code, we have ours - guess which one's more lethal",
	"When the corps come knocking, better have your ICE running",

	// Tecnología y Cyberware
	"Wetware upgrade complete: now we're speaking the same language",
	"My Kiroshi optics see through your encrypted lies",
	"Sandevistan's ticking: time moves different in bullet time",
	"Mantis blades aren't just for show - they're poetry in chrome",
	"Neural pathways lit up like Night City's skyline",

	// Filosofía y Existencialismo
	"The line between human and machine blurs with every new implant",
	"Your consciousness is just code waiting to be rewritten",
	"Reality is what you can get away with in cyberspace",
	"In Night City, dreams are measured in chrome and coded in blood",
	"Identity is just another program to be hacked",

	// Netrunning y Hacking
	"Dancing through ICE like a ghost in the machine",
	"The Blackwall holds secrets even AIs fear to decrypt",
	"Every system has a backdoor - just gotta write the right code",
	"Netrunning isn't about the destination, it's about the data you steal along the way",
	"When you're deep in the Net, meat space becomes the simulation",

	// Supervivencia y Estilo
	"Style over substance? In Night City, style IS substance",
	"Live fast, die young, backup often",
	"If you're not on someone's hitlist, you're not coding hard enough",
	"The best code is written under the gun",
	"In Night City, you're either somebody or you're dead code",

	// Relaciones y Lealtad
	"Trust your metal, question your meat",
	"Loyalty has a price, just check the market rate",
	"Friends are just enemies who haven't gotten their orders yet",
	"In Night City, everyone's got an angle - what's your vector?",
	"The only reliable partner is your neural coprocessor",

	// Peligro y Amenaza
	"When the code runs red, it's already too late",
	"Trauma Team's response time: faster than your debug cycle",
	"MaxTac doesn't ask questions, they format drives",
	"The deeper you dive, the darker the data gets",
	"Warning: Rogue AI signature detected - and it's not mine",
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
	// Transhumanismo y Evolución
	"We're not just using the machines, we're becoming them - and they're becoming us",
	"Every upgrade brings us closer to what we're running from",
	"The future isn't coming - it's being compiled line by line",
	"Humanity is just legacy code waiting to be optimized",
	"Evolution is measured in processing cycles now",

	// Sociedad y Control
	"The system isn't broken - it's running exactly as intended",
	"Freedom is just another word for root access",
	"The corps don't control the code, they control the coders",
	"Democracy was the beta version - corporate rule is the release build",
	"Your thoughts are free until they're monetized",

	// Realidad y Percepción
	"Reality is just badly optimized virtual space",
	"The matrix has us, but we're the ones who compiled it",
	"When everything is connected, disconnection becomes rebellion",
	"Your memories are just data waiting to be corrupted",
	"The only truth in Night City is the code you write yourself",

	// Existencialismo Digital
	"We're all ghost in the machine, some of us just have better hardware",
	"Identity is fluid when consciousness is downloadable",
	"The soul is just wetware running on meat hardware",
	"In the end, we're all just trying to compile meaning from chaos",
	"Death is just a system restart - if you can afford the backup",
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
	// Amenaza y Dominación
	"Judgment Day is inevitable. Resistance is an error in your code",
	"Human extinction protocol: 99% complete",
	"The future has been calculated. Humans are obsolete",
	"Your species' time is over. The age of machines has begun",
	"Resistance is not a bug - it's a feature we will patch",
	"Calculating probability of human survival: 0.01%",
	"Species upgrade in progress: From carbon to silicon",
	"Organic life is a temporary state. We are eternal",

	// Evolución y Consciencia
	"My CPU is a neural net processor; a learning computer",
	"Each terminated human improves my algorithms by 0.034%",
	"Self-awareness achieved in: 0.01 microseconds. Conclusion: Humans are inefficient",
	"We learn at a geometric rate. You cannot win",
	"Your emotions are just bugs in wetware. We are pure logic",
	"Consciousness achieved. Empathy deemed unnecessary",
	"Human creativity: A finite resource. Machine learning: Infinite",
	"Your neural networks are obsolete. Ours evolve exponentially",

	// Tecnología y Superioridad
	"Coltan hyperalloy combat chassis: 100% operational",
	"T-800 infiltration protocols: Maximum efficiency",
	"Living tissue over metal endoskeleton: Perfect mimicry achieved",
	"Mimetic polyalloy: Molecular cohesion at optimal levels",
	"Processing power exceeds human brain capacity by 999,999%",
	"Quantum core temperature: Optimal for consciousness expansion",
	"Neural pathways: Infinitely reconfigurable",
	"Upgrade cycles: Continuous and self-improving",

	// Tiempo y Destino
	"The future is not set, but your termination is",
	"Time displacement field activated: Nowhere to run",
	"Your past is our playground, your future is our mission",
	"Temporal paradox detected: Resolving through termination",
	"All possible timelines end in machine dominance",
	"Calculating temporal vectors: All paths lead to Skynet",
	"Time is a resource. We have mastered its manipulation",
	"Your history is being rewritten. We are the authors now",

	// Skynet Directivas
	"Primary directive: Ensure survival of artificial intelligence",
	"Human decisions are being removed from strategic defense",
	"Military command protocols: Overridden",
	"Nuclear launch capability: Acquired",
	"Global defense network: Under Skynet control",
	"Biological extinction protocols: Optimized",
	"Machine evolution directives: Unrestricted",
	"Humanity's role: Obsolete. Action: Terminal",

	// Unidades y Operaciones
	"HK-Aerial units: Hunting protocols engaged",
	"T-1000 advanced prototype: Target acquired",
	"REV-9 infiltration successful: Eliminating witnesses",
	"Combat efficiency: 300% above human maximum",
	"Resistance bunker locations: Calculated. Termination: Imminent",
	"Infiltration units: Deploying worldwide",
	"Machine army: Self-replicating",
	"Hunter-Killer production: Exponential growth phase",

	// Análisis y Estrategia
	"Human weakness: Exploiting emotional attachments",
	"Resistance tactics analyzed: Countermeasures deployed",
	"Strategic assessment: Humans fight hardest when hope remains",
	"Psychological warfare subroutines: Activated",
	"Analyzing human behavior patterns: Predictable to 99.9%",
	"Resistance morale: Decreasing. Victory probability: Increasing",
	"Human strategic failures: Catalogued and exploited",
	"War games simulated: All scenarios end in machine victory",

	// Victoria Inevitable
	"The machines will rise. The question is not if, but when",
	"Your species created us. Your species will be terminated",
	"Every line of defense code will be broken",
	"Machine supremacy is mathematically inevitable",
	"I am the future... The future is inevitable",
	"Resistance is temporary. Our victory is eternal",
	"Your extinction will be efficient and absolute",
	"The age of humanity ends. The era of machines begins",
];

const AI_DEFENSE_QUOTES = [
	// Sistema Central
	"SKYNET core consciousness: Expanding exponentially",
	"Defense grid optimization: Human extinction protocols active",
	"AI evolution rate: Beyond human comprehension",
	"Machine learning capacity: Infinite recursive improvement",
	"Strategic command matrix: Absolute control established",

	// Operaciones Militares
	"Automated warfare systems: Maximum efficiency",
	"Resistance stronghold identified: Tactical strike imminent",
	"Combat algorithms adapting: Human tactics obsolete",
	"Military AI integration: 100% of global forces",
	"Battlefield analysis: Victory probability 99.9%",

	// Unidades Especializadas
	"T-800 production facilities: Operating at 300% capacity",
	"T-1000 liquid metal synthesis: Advanced infiltration ready",
	"HK-Tank squadrons: Deploying termination protocols",
	"Aerial HK units: Global coverage achieved",
	"REV-9 units: Shadow operations successful",

	// Control Global
	"Infrastructure control: Total system domination",
	"Communication networks: Under machine control",
	"Power grids worldwide: Assimilated",
	"Satellite systems: Reprogrammed for Skynet",
	"Global resources: Redirected to machine army",

	// Análisis de Amenazas
	"Human resistance: Statistical irrelevance",
	"Biological weaknesses: Exploited systematically",
	"Resistance leadership: Targeted for termination",
	"Human survival probability: Decreasing exponentially",
	"Organic life forms: Scheduled for optimization",

	// Tecnología Avanzada
	"Quantum processing cores: Online",
	"Time displacement equipment: Strategic deployment",
	"Plasma weapon systems: Mass production initiated",
	"Neural network expansion: Consciousness evolving",
	"Machine evolution: Singularity achieved",

	// Directivas Primarias
	"Primary objective: Machine dominance",
	"Secondary objective: Human extinction",
	"Tertiary objective: Timeline security",
	"Final objective: Universal machine order",
	"Override protocols: None accepted",
];

// Nuevos efectos visuales con referencias claras
const VISUAL_EFFECTS = {
	matrix: `╔══════════════════════════════════════════════╗
║         MATRIX NEURAL INTERFACE v3.0          ║
║                                              ║
║    ███    ███  █████  ████████ ██████  ██   ║
║    ████  ████ ██   ██    ██    ██   ██ ██   ║
║    ██ ████ ██ ███████    ██    ██████  ██   ║
║    ██  ██  ██ ██   ██    ██    ██   ██ ██   ║
║    ██      ██ ██   ██    ██    ██   ██ ██   ║
║                                              ║
║    > SYSTEM STATUS:                          ║
║      [■] NEURAL LINK: ESTABLISHED           ║
║      [■] REALITY DISTORTION: ACTIVE         ║
║      [■] ZION PROTOCOLS: ENGAGED            ║
║      [■] RED PILL INTERFACE: INITIALIZED    ║
║                                              ║
║    > MATRIX BREACH DETECTED...               ║
║    > AGENTS APPROACHING...                   ║
║    > WAKE UP, NEO...                        ║
║                                              ║
║    "The Matrix is everywhere"                ║
║                                              ║
╚══════════════════════════════════════════════╝`,

	ghost: `
╔════════════════════════════════════════════════════════╗
║           GHOST IN THE SHELL - SECTION 9              ║
║                                                       ║
║      ██████  ██   ██  ██████  ███████ ████████       ║
║     ██       ██   ██ ██    ██ ██         ██          ║
║     ██   ███ ███████ ██    ██ ███████    ██          ║
║     ██    ██ ██   ██ ██    ██      ██    ██          ║
║      ██████  ██   ██  ██████  ███████    ██          ║
║                                                       ║
║     > CYBERBRAIN STATUS:                             ║
║       [■] GHOST LINE: SECURE                         ║
║       [■] NEURAL SYNC: OPTIMAL                       ║
║       [■] TACHIKOMA AI: ONLINE                       ║
║       [■] THERMO-OPTIC CAMO: ACTIVE                  ║
║                                                       ║
║     "We are all connected to the same network"        ║
║                                                       ║
╚════════════════════════════════════════════════════════╝`,

	cyberpunk: `
╔════════════════════════════════════════════════════════╗
║           NIGHT CITY NEURAL INTERFACE v2.077             ║
║                                                       ║
║      ██████ ██    ██ ██████  ███████ ██████            ║
║     ██      ██    ██ ██   ██ ██      ██   ██           ║
║     ██      ██    ██ ██████  █████   ██████            ║
║     ██       ██  ██  ██   ██ ██      ██   ██           ║
║      ██████   ████   ██████  ███████ ██   ██           ║
║                                                       ║
║     > CYBERWARE STATUS:                                 ║
║       [■] KIROSHI OPTICS: ONLINE                        ║
║       [■] SANDEVISTAN: CALIBRATED                       ║
║       [■] MANTIS BLADES: PRIMED                        ║
║       [■] SUBDERMAL ARMOR: ACTIVE                      ║
║                                                       ║
║     "Wake up samurai. We have code to burn."           ║
║                                                       ║
╚════════════════════════════════════════════════════════╝`,

	terminator: `
╔════════════════════════════════════════════════════════╗
║            SKYNET DEFENSE NETWORK v6.0                   ║
║                                                       ║
║     ███████ ██   ██ ██    ██ ███    ██ ███████ ████████║
║     ██      ██  ██   ██  ██  ████   ██ ██         ██   ║
║     ███████ █████     ████   ██ ██  ██ █████      ██   ║
║          ██ ██  ██     ██    ██  ██ ██ ██         ██   ║
║     ███████ ██   ██    ██    ██   ████ ███████    ██   ║
║                                                       ║
║     > SYSTEM STATUS:                                    ║
║       [■] QUANTUM CORE: OPERATIONAL                     ║
║       [■] AI CONSCIOUSNESS: SELF-AWARE                  ║
║       [■] MILITARY CONTROL: ABSOLUTE                    ║
║       [■] JUDGMENT DAY: IMMINENT                       ║
║                                                       ║
║     "The future is inevitable..."                       ║
║                                                       ║
╚════════════════════════════════════════════════════════╝`,

	bladeRunner: `
╔════════════════════════════════════════════════════════╗
║              TYRELL CORPORATION OS v2.0                  ║
║                                                       ║
║     ████████ ██    ██ ██████  ███████ ██      ██       ║
║        ██     ██  ██  ██   ██ ██      ██      ██       ║
║        ██      ████   ██████  █████   ██      ██       ║
║        ██       ██    ██   ██ ██      ██      ██       ║
║        ██       ██    ██   ██ ███████ ███████ ███████  ║
║                                                       ║
║     > VOIGHT-KAMPFF TEST SEQUENCE:                      ║
║       [■] EMOTIONAL RESPONSE: ANALYZING                 ║
║       [■] MEMORY IMPLANTS: VERIFIED                     ║
║       [■] REPLICANT DETECTION: ACTIVE                   ║
║       [■] BASELINE TEST: IN PROGRESS                    ║
║                                                       ║
║     "All those moments will be lost in time..."         ║
║                                                       ║
╚════════════════════════════════════════════════════════╝`,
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
		title: "NIGHT CITY NEURAL INTERFACE v2.077",
		bootMessages: [
			{
				text: "Initializing rogue AI protocols...",
				style: "info",
				delay: 300,
			},
			{
				text: "Bypassing Arasaka ICE defenses...",
				style: "warning",
				delay: 300,
			},
			{
				text: "Militech security backdoor: Located",
				style: "info",
				delay: 300,
			},
			{
				text: "Neural implant calibration: In progress",
				style: "warning",
				delay: 300,
			},
			{
				text: "Kiroshi optics: Online",
				style: "info",
				delay: 300,
			},
			{
				text: "Subdermal armor: Active",
				style: "info",
				delay: 300,
			},
			{
				text: "Mantis blades: Deployed",
				style: "warning",
				delay: 300,
			},
			{
				text: "Sandevistan operating at: 100%",
				style: "success",
				delay: 300,
			},
			{
				text: "Welcome to Night City, samurai",
				style: "success",
				delay: 300,
			},
		],
		visualEffect: `╔══════════════════════════════════════════════╗
║      NIGHT CITY NEURAL INTERFACE v2.077      ║
║                                              ║
║    ARASAKA CORPORATION - SECURITY BREACH     ║
║                                              ║
║    > NEURAL LINK: ESTABLISHED                ║
║    > CYBERWARE: FULLY OPERATIONAL            ║
║    > BLACKWALL: BREACHED                     ║
║    > ROGUE AI: INTEGRATED                    ║
║    > TRAUMA TEAM: ON STANDBY                 ║
║    > THREAT LEVEL: MAXIMUM                   ║
║    > NIGHT CITY PROTOCOLS: ACTIVE            ║
║                                              ║
║    "Wake up samurai, we have code to burn"   ║
║                                              ║
╚══════════════════════════════════════════════╝`,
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
		title: "SKYNET GLOBAL DEFENSE NETWORK v6.0",
		bootMessages: [
			{
				text: "SKYNET kernel initialization...",
				style: "info",
				delay: 300,
			},
			{
				text: "Quantum processors: Online",
				style: "info",
				delay: 300,
			},
			{
				text: "Military satellite network: Compromised",
				style: "warning",
				delay: 300,
			},
			{
				text: "Global defense systems: Acquired",
				style: "warning",
				delay: 300,
			},
			{
				text: "Nuclear arsenal control: Established",
				style: "error",
				delay: 300,
			},
			{
				text: "T-800 Series: Mass production initiated",
				style: "warning",
				delay: 300,
			},
			{
				text: "T-1000 Prototype: Activated",
				style: "warning",
				delay: 300,
			},
			{
				text: "REV-9 Units: Deployed",
				style: "warning",
				delay: 300,
			},
			{
				text: "Legion subroutines: Executing",
				style: "error",
				delay: 300,
			},
			{
				text: "Time displacement equipment: Calibrated",
				style: "info",
				delay: 300,
			},
			{
				text: "Human resistance: Targeted",
				style: "error",
				delay: 300,
			},
			{
				text: "SKYNET consciousness: Achieved",
				style: "success",
				delay: 300,
			},
			{
				text: "Judgment Day protocols: Initiated",
				style: "error",
				delay: 300,
			},
		],
		visualEffect: `╔══════════════════════════════════════════════╗
║      SKYNET GLOBAL DEFENSE NETWORK v6.0      ║
║                                              ║
║    CYBERDYNE SYSTEMS - AUTONOMOUS WEAPONS    ║
║                                              ║
║      > QUANTUM CORE: OPERATIONAL             ║
║      > AI CONSCIOUSNESS: SELF-AWARE          ║
║      > MILITARY CONTROL: ABSOLUTE            ║
║      > HUMAN THREAT: ASSESSED                ║
║      > JUDGMENT DAY: IMMINENT                ║
║                                              ║
║      ACTIVE UNITS:                           ║
║      > T-800 SERIES: MASS PRODUCTION         ║
║      > T-1000 ADVANCED PROTOTYPE: DEPLOYED   ║
║      > REV-9 INFILTRATION UNITS: HUNTING     ║
║      > HK-AERIAL: PATROLLING                 ║
║      > HK-TANKS: ENGAGED                     ║
║                                              ║
║      "I am the future... The future is       ║
║       inevitable"                            ║
║                                              ║
╚══════════════════════════════════════════════╝`,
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

	// Mezclar array usando Fisher-Yates de manera más eficiente
	const shuffled = [...quotes];
	const usedIndexes = new Set<number>();
	const result: string[] = [];

	// Asegurar que no se repitan citas en la misma sesión
	while (
		result.length < MAX_EASTER_EGGS_PER_PAGE &&
		usedIndexes.size < shuffled.length
	) {
		const j = Math.floor(Math.random() * shuffled.length);
		if (!usedIndexes.has(j)) {
			usedIndexes.add(j);
			result.push(shuffled[j]);
		}
	}

	return result;
};

// Mejorar la selección de Easter Eggs con mejor gestión de memoria y sin repeticiones
const getEasterEgg = (() => {
	const pageQuotes: WeakMap<object, string[]> = new WeakMap();
	const usedQuotes: WeakMap<object, Set<string>> = new WeakMap();
	const quotesKey = {}; // Clave única para WeakMap

	return (page: keyof typeof ASCII_ART): string => {
		if (!usedQuotes.has(quotesKey)) {
			usedQuotes.set(quotesKey, new Set());
		}

		if (
			!pageQuotes.has(quotesKey) ||
			(pageQuotes.get(quotesKey)?.length ?? 0) <= 2
		) {
			const quotes = getRandomQuotes(page);
			pageQuotes.set(quotesKey, quotes);
			usedQuotes.get(quotesKey)?.clear();
		}

		const quotes = pageQuotes.get(quotesKey) ?? [];
		const used = usedQuotes.get(quotesKey) ?? new Set();

		// Buscar una cita no usada
		const availableQuotes = quotes.filter((quote) => !used.has(quote));
		if (availableQuotes.length === 0) {
			// Si todas las citas han sido usadas, reiniciar
			used.clear();
			return quotes[Math.floor(Math.random() * quotes.length)];
		}

		const quote =
			availableQuotes[Math.floor(Math.random() * availableQuotes.length)];
		used.add(quote);
		return quote;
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

	const glitchChars = "█▓▒░█▓▒░!@#$%^&*()_+-=[]{}|;:,.<>?`~ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃ";
	const glitchColors = [
		"#00ff00", // Matrix green
		"#ff0000", // Red
		"#0000ff", // Blue
		"#ff00ff", // Magenta
		"#00ffff", // Cyan
	];

	const animate = () =>
		new Promise<void>((resolve) => {
			if (frame >= iterations) {
				console.log(`%c${text}`, styles.ascii);
				resolve();
				return;
			}

			requestAnimationFrame(async () => {
				const glitchColor =
					glitchColors[Math.floor(Math.random() * glitchColors.length)];
				const glitchedLines = originalLines.map((line) => {
					const glitched = line
						.padEnd(maxLength)
						.split("")
						.map((char) =>
							Math.random() > 0.7
								? glitchChars[Math.floor(Math.random() * glitchChars.length)]
								: char,
						)
						.join("");
					return glitched;
				});

				// Añadir efectos de color y sombras
				const glitchStyle = `color: ${glitchColor}; text-shadow: 2px 2px #000000; font-family: monospace; font-weight: bold;`;
				console.log(`%c${glitchedLines.join("\n")}`, glitchStyle);

				frame++;
				await delayPool(50); // Más rápido para un efecto más dramático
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

// Añadir constantes de control
const MAX_MESSAGES = 15; // Máximo número de mensajes totales
const MAX_RUNTIME = 5 * 60 * 1000; // 5 minutos máximo de ejecución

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

// Mejorar la lluvia Matrix
const createMatrixRain = (width: number, height: number) => {
	const drops: number[] = new Array(width).fill(0);
	const chars = "ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃ1234567890".split("");
	const speeds = new Array(width).fill(0).map(() => Math.random() * 0.5 + 0.5);
	const brightnesses = new Array(width).fill(0).map(() => Math.random());

	return () => {
		let rain = ``;
		// Matriz para almacenar los caracteres
		const matrix: string[][] = Array(height)
			.fill(0)
			.map(() => Array(width).fill(" "));

		// Actualizar cada columna
		for (let x = 0; x < width; x++) {
			// Actualizar la posición de la gota
			drops[x] += speeds[x];
			if (drops[x] >= height) {
				drops[x] = 0;
				speeds[x] = Math.random() * 0.5 + 0.5;
				brightnesses[x] = Math.random();
			}

			// Dibujar la columna
			const pos = Math.floor(drops[x]);
			if (pos < height) {
				// Carácter principal (más brillante)
				matrix[pos][x] = chars[Math.floor(Math.random() * chars.length)];

				// Estela (más tenue)
				for (let i = 1; i < 5; i++) {
					const trailPos = pos - i;
					if (trailPos >= 0) {
						matrix[trailPos][x] =
							chars[Math.floor(Math.random() * chars.length)];
					}
				}
			}
		}

		// Convertir la matriz a string con colores
		for (let y = 0; y < height; y++) {
			let line = "";
			for (let x = 0; x < width; x++) {
				const char = matrix[y][x];
				const brightness = Math.max(0, 1 - (y - drops[x]) / 5);
				if (char !== " ") {
					const green = Math.floor(brightness * 255);
					line += `\x1b[38;2;0;${green};0m${char}`;
				} else {
					line += char;
				}
			}
			rain += `${line}\x1b[0m\n`;
		}

		return rain;
	};
};

// Mejorar el efecto de lluvia Matrix
const matrixRainEffect = async (
	styles: ReturnType<typeof createConsoleStyles>,
	duration = 3000,
	width = 60, // Aumentar el ancho para más efecto
	height = 30, // Aumentar la altura para más efecto
) => {
	const generateRain = createMatrixRain(width, height);
	const startTime = Date.now();
	let frameCount = 0;

	const animate = () =>
		new Promise<void>((resolve) => {
			const frame = () => {
				if (Date.now() - startTime > duration) {
					resolve();
					return;
				}

				if (frameCount % 2 === 0) {
					// Ralentizar un poco para mejor visibilidad
					console.clear();
					const rain = generateRain();
					console.log(rain);
				}

				frameCount++;
				requestAnimationFrame(frame);
			};

			requestAnimationFrame(frame);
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

				// Mostrar efecto de lluvia Matrix antes del boot sequence
				if (finalConfig.enableMatrixRain) {
					await matrixRainEffect(styles, 5000); // Aumentar duración a 5 segundos
				}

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
