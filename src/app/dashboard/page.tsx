export default function DashboardPage() {
	return (
		<div className="container mx-auto py-8">
			<h1 className="text-4xl font-bold mb-8">Analytics Dashboard</h1>

			<div className="text-center text-muted-foreground mt-16">
				<p className="text-lg mb-4">
					Analytics coming soon. Consider integrating with:
				</p>
				<ul className="space-y-2">
					<li>
						<a href="https://posthog.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
							PostHog
						</a> - Open source product analytics with heatmaps
					</li>
					<li>
						<a href="https://plausible.io" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
							Plausible
						</a> - Privacy-focused analytics
					</li>
					<li>
						<a href="https://vercel.com/analytics" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
							Vercel Analytics
						</a> - Built for Next.js
					</li>
				</ul>
			</div>
		</div>
	);
}