// Common Types
type Link = {
	name: string;
	href: string;
};

type Hero = {
	title: string;
	subtitle: string;
};

// Home Page Types
type HomeHero = {
	badge: string;
	title: string;
	subtitle: string;
	description: string;
	cta: {
		primary: string;
		secondary: string;
	};
};

type HomeExpertiseArea = {
	number: string;
	title: string;
	description: string;
};

type HomeExpertise = {
	title: string;
	mainDescription: string;
	areas: HomeExpertiseArea[];
	conclusion: string;
};

type ValuePropositionItem = {
	title: string;
	description: string;
};

type ValueProposition = {
	title: string;
	items: ValuePropositionItem[];
};

type Newsletter = {
	badge: string;
	title: string;
	description: string;
	emailPlaceholder: string;
	buttonText: string;
	features: string[];
};

type BlogPost = {
	title: string;
	description: string;
	date: string;
	readTime: string;
	category: string;
	tags: string[];
	slug: string;
};

type FeaturedPosts = {
	badge: string;
	title: string;
	description: string;
	posts: BlogPost[];
};

type CTA = {
	title: string;
	description: string;
	buttonText: string;
};

type ContactSection = {
	title: string;
	description: string;
	getInTouch: {
		title: string;
		email: {
			text: string;
			href: string;
		};
		linkedin: {
			text: string;
			href: string;
		};
	};
	availableFor: {
		title: string;
		services: string[];
	};
};

type BrandsSection = {
	title: string;
	companies: {
		name: string;
		logo: string;
	}[];
};

type HomeContent = {
	hero: HomeHero;
	brands: BrandsSection;
	expertise: HomeExpertise;
	valueProposition: ValueProposition;
	newsletter: Newsletter;
	featuredPosts: FeaturedPosts;
	cta: CTA;
	contact: ContactSection;
	featuredProjects: {
		title: string;
		description: string;
		viewAllText: string;
		items: {
			title: string;
			description: string;
			impact: string;
			tags: string[];
			date: string;
		}[];
	};
};

// Footer Types
type FooterLogo = {
	text: string;
	description: string;
};

type FooterNavigation = {
	title: string;
	links: Link[];
};

type FooterConnect = {
	title: string;
	links: Link[];
};

type FooterInsights = {
	title: string;
	description: string;
	cta: {
		text: string;
		href: string;
	};
};

type FooterLegal = {
	copyright: string;
	links: Link[];
};

type FooterContent = {
	logo: FooterLogo;
	navigation: FooterNavigation;
	connect: FooterConnect;
	insights: FooterInsights;
	legal: FooterLegal;
};

// Page Types
type AboutContent = {
	hero: Hero & {
		subtitle: string;
	};
	sections: {
		id: string;
		title: string;
		content?: string[];
		achievements?: string[];
	}[];
	cta: {
		title: string;
		description: string;
		buttonText: string;
		buttonHref: string;
	};
};

type ExpertiseCapability = {
	name: string;
	description: string;
};

type ExpertiseMetric = {
	label: string;
	value: string;
	description: string;
};

type ExpertiseArea = {
	title: string;
	description: string;
	capabilities: ExpertiseCapability[];
	metrics: ExpertiseMetric[];
};

type ExpertiseContent = {
	hero: Hero;
	areas: ExpertiseArea[];
};

type ProjectTechnology = {
	name: string;
	color: string;
};

type ProjectImpact = {
	metric: string;
	value: string;
	description: string;
};

type Project = {
	id: string;
	period: string;
	title: string;
	subtitle: string;
	client: string;
	duration: string;
	challenge: string;
	solution: string[];
	impact: ProjectImpact[];
	methodology: string[];
	technologies: ProjectTechnology[];
};

type ProjectsContent = {
	hero: {
		title: string;
		subtitle: string;
	};
	items: Project[];
	cta: {
		title: string;
		description: string;
		buttonText: string;
		buttonHref: string;
	};
};

type ContactContent = {
	hero: Hero;
	form: {
		title: string;
		description: string;
		submitButton: string;
	};
};

type BlogContent = {
	navigation: {
		backToText: string;
		backAriaLabel: string;
		readTimeAriaLabel: string;
	};
	share: {
		title: string;
		shareData: {
			titlePrefix: string;
			textPrefix: string;
		};
	};
	hero: Hero & {
		heading: string;
		description: string;
	};
	filters: {
		categories: string[];
		searchPlaceholder: string;
		clearFiltersText: string;
		noResultsText: string;
	};
	newsletter: {
		badge: string;
		title: string;
		description: string;
		emailPlaceholder: string;
		buttonText: string;
		loadingText: string;
		successText: string;
		errorText: string;
		socialProof: string;
	};
};

type CommonContent = {
	navigation: {
		[key: string]: string;
	};
	footer: {
		copyright: string;
		socialLinks: {
			[key: string]: string;
		};
	};
};

type SolutionsContent = {
	title: string;
	introduction: string;
	areas: {
		title: string;
		items: string[];
	}[];
	conclusion: string;
};

// Main Site Content Type
export type SiteContent = {
	metadata: {
		siteTitle: string;
		siteDescription: string;
		siteKeywords: string[];
	};
	home: HomeContent;
	footer: FooterContent;
	about: AboutContent;
	expertise: ExpertiseContent;
	projects: ProjectsContent;
	contact: ContactContent;
	blog: BlogContent;
	common: CommonContent;
	solutions: SolutionsContent;
};

// Export specific section types
export type {
	HomeContent,
	FooterContent,
	AboutContent,
	ExpertiseContent,
	ProjectsContent,
	ContactContent,
	BlogContent,
	CommonContent,
	SolutionsContent,
	// Utility types
	Link,
	Hero,
	BlogPost,
	HomeExpertiseArea,
	ValuePropositionItem,
	ExpertiseCapability,
	ExpertiseMetric,
	Project,
	ProjectTechnology,
	ProjectImpact
};
