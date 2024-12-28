import MobileMenu from "./mobile-menu";

export default function Navigation() {
	return (
		<nav className="fixed w-full z-50">
			<div className="container py-6">
				<div className="flex justify-between items-center">
					<a href="/" className="group relative flex items-center">
						<span className="font-logo text-lg font-light tracking-tight text-accent transition-colors duration-300 ease-out">
							petruarakiss
						</span>
						<span className="absolute bottom-0 left-0 h-px w-0 bg-accent transition-all duration-300 ease-out group-hover:w-full" />
					</a>
					<div className="hidden md:flex items-center space-x-12">
						{["About", "Expertise", "Projects", "Contact"].map((item) => (
							<a
								key={item}
								href={`#${item.toLowerCase()}`}
								className="group relative py-2"
							>
								<span className="relative z-10 text-sm text-white transition-colors duration-300 ease-out group-hover:text-accent">
									{item}
								</span>
								<span className="absolute bottom-0 left-0 h-px w-0 bg-accent transition-all duration-300 ease-out group-hover:w-full" />
							</a>
						))}
					</div>
					<MobileMenu />
				</div>
			</div>
		</nav>
	);
}
