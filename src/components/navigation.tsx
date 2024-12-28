import Link from "next/link";
import MobileMenu from "./mobile-menu";

export default function Navigation() {
	return (
		<nav className="absolute w-full z-50">
			<div className="container py-6">
				<div className="flex justify-between items-center">
					<Link href="/" className="group relative flex items-center">
						<span className="font-logo text-lg font-light tracking-tight text-accent transition-colors duration-300 ease-out">
							petruarakiss
						</span>
						<span className="absolute bottom-0 left-0 h-px w-0 bg-accent transition-all duration-300 ease-out group-hover:w-full" />
					</Link>
					<div className="hidden md:flex items-center space-x-12">
						{[
							{ name: "Blog", href: "/blog" },
							{ name: "Expertise", href: "/expertise" },
							{ name: "Projects", href: "/projects" },
							{ name: "About", href: "/about" },
							{ name: "Contact", href: "/contact" },
						].map((item) => (
							<Link
								key={item.name}
								href={item.href}
								className="group relative py-2"
							>
								<span className="relative z-10 text-sm text-white transition-colors duration-300 ease-out group-hover:text-accent">
									{item.name}
								</span>
								<span className="absolute bottom-0 left-0 h-px w-0 bg-accent transition-all duration-300 ease-out group-hover:w-full" />
							</Link>
						))}
					</div>
					<MobileMenu />
				</div>
			</div>
		</nav>
	);
}
