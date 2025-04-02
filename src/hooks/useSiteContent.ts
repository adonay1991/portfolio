// Importar archivos JSON individuales
import metadata from "../content/metadata.json";
import common from "../content/common.json";
import home from "../content/pages/home.json";
import about from "../content/pages/about.json";
import expertise from "../content/pages/expertise.json";
import projects from "../content/pages/projects.json";
import contact from "../content/pages/contact.json";
import blog from "../content/pages/blog.json";
import solutions from "../content/pages/solutions.json";
import footer from "../content/components/footer.json";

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

// Combinar todos los archivos en un solo objeto
const transformedContent: SiteContent = {
	metadata,
	home,
	footer,
	about,
	expertise,
	projects,
	contact, 
	blog,
	common,
	solutions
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