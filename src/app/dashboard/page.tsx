import { Suspense } from "react";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { HeatmapView } from "./components/heatmap-view";
import { PerformanceView } from "./components/performance-view";
import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardPage() {
	return (
		<div className="container mx-auto py-8">
			<h1 className="text-4xl font-bold mb-8">Analytics Dashboard</h1>

			<Tabs defaultValue="heatmap" className="w-full">
				<TabsList className="mb-8">
					<TabsTrigger value="heatmap">Heatmap</TabsTrigger>
					<TabsTrigger value="performance">Performance</TabsTrigger>
				</TabsList>

				<TabsContent value="heatmap" className="space-y-8">
					<Card className="p-6">
						<h2 className="text-2xl font-semibold mb-4">
							User Interactions Heatmap
						</h2>
						<Suspense fallback={<Skeleton className="w-full h-[400px]" />}>
							<HeatmapView />
						</Suspense>
					</Card>
				</TabsContent>

				<TabsContent value="performance" className="space-y-8">
					<Card className="p-6">
						<h2 className="text-2xl font-semibold mb-4">Performance Metrics</h2>
						<Suspense fallback={<Skeleton className="w-full h-[400px]" />}>
							<PerformanceView />
						</Suspense>
					</Card>
				</TabsContent>
			</Tabs>
		</div>
	);
}
