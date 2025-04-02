import siteContent from "../content/site-content.json";
import type {
	SiteContent,
	HomeContent,
	FooterContent,
	AboutContent,
	ExpertiseContent,
	ProjectsContent,
	ContactContent,
	BlogContent,
	CommonContent,
} from "../types/content";

// Validate and transform the JSON to match our types
const transformedContent: SiteContent = {
	metadata: siteContent.metadata,
	home: {
		hero: siteContent.home.hero,
		brands: siteContent.home.brands,
		expertise: siteContent.home.expertise,
		valueProposition: siteContent.home.valueProposition,
		newsletter: siteContent.home.newsletter,
		featuredPosts: siteContent.home.featuredPosts,
		cta: siteContent.home.cta,
		contact: siteContent.home.contact,
		featuredProjects: siteContent.home.featuredProjects
	},
	footer: siteContent.footer,
	about: {
		hero: siteContent.about.hero,
		sections: siteContent.about.sections,
		cta: siteContent.about.cta
	},
	expertise: siteContent.expertise,
	projects: siteContent.projects,
	contact: siteContent.contact,
	blog: siteContent.blog,
	common: siteContent.common,
	solutions: siteContent.solutions
};

export const useSiteContent = () => {
	return transformedContent;
};

// Utility hooks for specific sections
export const useHomeContent = () => {
	const content = useSiteContent();
	return content.home;
};

export const useFooterContent = () => {
	const content = useSiteContent();
	const currentYear = new Date().getFullYear();
	
	// Crear una copia del footer con el año actualizado en el copyright
	return {
		...content.footer,
		legal: {
			...content.footer.legal,
			copyright: content.footer.legal.copyright.replace(/\d{4}/, currentYear.toString())
		}
	};
};

export const useAboutContent = () => {
	const content = useSiteContent();
	return content.about;
};

export const useExpertiseContent = () => {
	const content = useSiteContent();
	return content.expertise;
};

export const useProjectsContent = () => {
	const content = useSiteContent();
	return content.projects;
};

export const useContactContent = () => {
	const content = useSiteContent();
	return content.contact;
};

export const useBlogContent = () => {
	const content = useSiteContent();
	return content.blog;
};

export const useCommonContent = () => {
	const content = useSiteContent();
	return content.common;
};

// Type exports
export type {
	SiteContent,
	HomeContent,
	FooterContent,
	AboutContent,
	ExpertiseContent,
	ProjectsContent,
	ContactContent,
	BlogContent,
	CommonContent,
};
