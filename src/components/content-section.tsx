import type { ReactNode } from "react";
import SectionHeader from "./section-header";

interface ContentSectionProps {
	badge: string;
	title: string;
	children: ReactNode;
	gradientFrom?: string;
	gradientTo?: string;
}

export default function ContentSection({
	badge,
	title,
	children,
	gradientFrom = "transparent",
	gradientTo = "[#0A0A0A]/50",
}: ContentSectionProps) {
	const gradientClasses = `absolute inset-0 bg-gradient-to-b from-${gradientFrom} to-${gradientTo}`;

	return (
		<section className="bg-[#0A0A0A] py-32 relative overflow-hidden">
			<div className={gradientClasses} />
			<div className="container relative">
				<SectionHeader badge={badge} title={title} />
				{children}
			</div>
		</section>
	);
}
