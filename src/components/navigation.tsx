import Link from "next/link";
import MobileMenu from "./mobile-menu";

export default function Navigation() {
	return (
		<nav className="absolute w-full z-50">
			<div className="container py-6">
				<div className="flex justify-between items-center">
					<Link href="/" className="group relative flex items-center">
						<span className="font-logo text-xl font-medium tracking-tight bg-gradient-to-r from-accent to-white bg-clip-text text-transparent hover:from-white hover:to-accent transition-all duration-500 ease-out">
							adonayrodriguez
						</span>
						<span className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-accent to-white transition-all duration-300 ease-out group-hover:w-full" />
					</Link>
					<div className="hidden md:flex items-center space-x-14">
						{[
							{ name: "Expertise", href: "/expertise" },
							{ name: "Projects", href: "/projects" },
							{ name: "About", href: "/about" },
							{ name: "Blog", href: "/blog" },
							{ name: "Contact", href: "/contact" },
						].map((item) => (
							<Link
								key={item.name}
								href={item.href}
								className="group relative py-2 px-1"
							>
								<span className="relative z-10 text-sm font-medium text-white/90 transition-all duration-300 ease-out group-hover:text-accent">
									{item.name}
								</span>
								<span className="absolute bottom-0 left-1/2 h-px w-0 bg-gradient-to-r from-accent to-white transition-all duration-300 ease-out group-hover:w-full group-hover:left-0" />
								<span className="absolute -inset-1 rounded-lg bg-white/5 opacity-0 transition-all duration-300 ease-out group-hover:opacity-100" />
							</Link>
						))}
					</div>
					<MobileMenu />
				</div>
			</div>
		</nav>
	);
}
