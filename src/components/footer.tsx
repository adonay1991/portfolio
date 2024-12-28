export default function Footer() {
	return (
		<footer className="bg-secondary py-12">
			<div className="container">
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
					<div>
						<span className="font-logo text-lg font-light tracking-tight text-accent block mb-4">
							petruarakiss
						</span>
						<p className="text-gray-400 font-light">
							Building the next generation of intelligent systems
						</p>
					</div>
					<div>
						<h4 className="text-white font-medium mb-4 tracking-wide">
							Connect
						</h4>
						<ul className="space-y-2">
							<li>
								<a
									href="https://linkedin.com/in/petruarakiss"
									className="group relative inline-block text-gray-400 hover:text-accent transition-colors font-light"
								>
									<span>LinkedIn</span>
									<span className="absolute bottom-0 left-0 h-px w-0 bg-accent transition-all duration-300 ease-out group-hover:w-full" />
								</a>
							</li>
							<li>
								<a
									href="mailto:petruarakiss@gmail.com"
									className="group relative inline-block text-gray-400 hover:text-accent transition-colors font-light"
								>
									<span>Email</span>
									<span className="absolute bottom-0 left-0 h-px w-0 bg-accent transition-all duration-300 ease-out group-hover:w-full" />
								</a>
							</li>
						</ul>
					</div>
				</div>
				<div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
					<p className="font-light">
						&copy; {new Date().getFullYear()} Petru Arakiss. All rights
						reserved.
					</p>
				</div>
			</div>
		</footer>
	);
}
