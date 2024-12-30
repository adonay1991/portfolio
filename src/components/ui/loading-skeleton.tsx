import { Skeleton } from "@/components/ui/skeleton";

export function HeaderSkeleton() {
	return (
		<div className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border/40">
			<div className="container flex h-20 items-center justify-between">
				{/* Logo skeleton */}
				<Skeleton className="h-8 w-32 bg-muted/50" />

				{/* Navigation items skeleton */}
				<div className="hidden md:flex items-center space-x-8">
					<Skeleton className="h-4 w-16 bg-muted/50" />
					<Skeleton className="h-4 w-16 bg-muted/50" />
					<Skeleton className="h-4 w-16 bg-muted/50" />
					<Skeleton className="h-4 w-16 bg-muted/50" />
				</div>

				{/* Mobile menu button skeleton */}
				<Skeleton className="h-10 w-10 bg-muted/50 md:hidden" />
			</div>
		</div>
	);
}

export function HeroSkeleton() {
	return (
		<div className="container pt-32 pb-20">
			{/* Hero title skeleton */}
			<div className="space-y-4 max-w-3xl">
				<Skeleton className="h-12 w-3/4 bg-muted/50" />
				<Skeleton className="h-12 w-1/2 bg-muted/50" />
			</div>

			{/* Hero description skeleton */}
			<div className="mt-8 space-y-3 max-w-2xl">
				<Skeleton className="h-5 w-full bg-muted/50" />
				<Skeleton className="h-5 w-4/5 bg-muted/50" />
				<Skeleton className="h-5 w-3/4 bg-muted/50" />
			</div>

			{/* CTA buttons skeleton */}
			<div className="mt-10 flex items-center space-x-4">
				<Skeleton className="h-12 w-32 bg-muted/50" />
				<Skeleton className="h-12 w-32 bg-muted/50" />
			</div>
		</div>
	);
}
