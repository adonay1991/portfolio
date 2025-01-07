import siteContent from "@/content/site-content.json";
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
} from "@/types/content";

export const useSiteContent = () => {
	return siteContent as SiteContent;
};

// Utility hooks for specific sections
export const useHomeContent = () => {
	const content = useSiteContent();
	return content.home;
};

export const useFooterContent = () => {
	const content = useSiteContent();
	return content.footer;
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
