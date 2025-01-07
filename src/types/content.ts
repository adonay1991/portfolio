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

type ExpertiseArea = {
	number: string;
	title: string;
	description: string;
};

type HomeExpertise = {
	title: string;
	mainDescription: string;
	areas: ExpertiseArea[];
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

type HomeContent = {
	hero: HomeHero;
	expertise: HomeExpertise;
	valueProposition: ValueProposition;
	newsletter: Newsletter;
	featuredPosts: FeaturedPosts;
	cta: CTA;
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
	content: {
		introduction: string;
		mission: string;
	};
};

type ExpertiseContent = {
	hero: Hero;
	areas: {
		title: string;
		description: string;
	}[];
};

type ProjectsContent = {
	hero: Hero;
	featured: {
		title: string;
		description: string;
		tags: string[];
	}[];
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
	hero: Hero;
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
	// Utility types
	Link,
	Hero,
	BlogPost,
	ExpertiseArea,
	ValuePropositionItem,
};
