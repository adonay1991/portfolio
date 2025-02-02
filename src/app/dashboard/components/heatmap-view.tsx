"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import {
	ScatterChart,
	Scatter,
	XAxis,
	YAxis,
	CartesianGrid,
	ResponsiveContainer,
	Cell,
} from "recharts";
import {
	ChartContainer,
	ChartTooltip,
	ChartTooltipContent,
	type ChartConfig,
} from "@/components/ui/chart";

interface HeatmapData {
	x: number;
	y: number;
	value: number;
}

const chartConfig: ChartConfig = {
	interactions: {
		label: "User Interactions",
		color: "hsl(var(--chart-1))",
	},
	heatmap: {
		label: "Interaction Density",
		color: "hsl(var(--chart-2))",
	},
};

const getHeatmapColor = (value: number, maxValue: number) => {
	const intensity = Math.min((value / maxValue) * 100, 100);
	return `hsla(var(--chart-1), ${intensity}%)`;
};

export function HeatmapView() {
	const [data, setData] = useState<HeatmapData[]>([]);
	const [timeRange, setTimeRange] = useState("24h");
	const [interactionType, setInteractionType] = useState("click");
	const [isLoading, setIsLoading] = useState(false);
	const [maxValue, setMaxValue] = useState(0);

	useEffect(() => {
		async function fetchData() {
			try {
				setIsLoading(true);
				const response = await fetch(
					`/api/analytics/heatmap?timeRange=${timeRange}&type=${interactionType}`,
				);
				const { results } = await response.json();

				// Procesar los datos para el heatmap
				const heatmapData: HeatmapData[] = [];
				const pointCounts = new Map<string, number>();
				let max = 0;

				for (const point of results) {
					const key = `${point.x},${point.y}`;
					const newCount = (pointCounts.get(key) || 0) + 1;
					pointCounts.set(key, newCount);
					max = Math.max(max, newCount);
				}

				// Convertir el Map a Array para iteración compatible
				for (const [key, count] of Array.from(pointCounts.entries())) {
					const [x, y] = key.split(",").map(Number);
					heatmapData.push({ x, y, value: count });
				}

				setMaxValue(max);
				setData(heatmapData);
			} catch (error) {
				console.error("Error fetching heatmap data:", error);
			} finally {
				setIsLoading(false);
			}
		}

		fetchData();
	}, [timeRange, interactionType]);

	return (
		<div className="space-y-4">
			<div className="flex items-center justify-between">
				<h2 className="text-2xl font-semibold tracking-tight">
					User Interaction Heatmap
				</h2>
				<div className="flex gap-4">
					<Select value={timeRange} onValueChange={setTimeRange}>
						<SelectTrigger className="w-[180px]">
							<SelectValue placeholder="Select time range" />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="24h">Last 24 hours</SelectItem>
							<SelectItem value="7d">Last 7 days</SelectItem>
							<SelectItem value="30d">Last 30 days</SelectItem>
						</SelectContent>
					</Select>

					<Select value={interactionType} onValueChange={setInteractionType}>
						<SelectTrigger className="w-[180px]">
							<SelectValue placeholder="Select interaction type" />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="click">Clicks</SelectItem>
							<SelectItem value="move">Mouse movement</SelectItem>
							<SelectItem value="scroll">Scroll</SelectItem>
						</SelectContent>
					</Select>
				</div>
			</div>

			<Card className={`p-6 ${isLoading ? "opacity-50" : ""}`}>
				<ChartContainer config={chartConfig} className="h-[500px]">
					<ResponsiveContainer>
						<ScatterChart
							data={data}
							margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
							accessibilityLayer
						>
							<CartesianGrid
								strokeDasharray="3 3"
								vertical={false}
								opacity={0.1}
							/>
							<XAxis
								type="number"
								dataKey="x"
								name="X"
								tickLine={false}
								tickMargin={10}
								axisLine={false}
								domain={[0, 1920]}
								tick={{ fill: "hsl(var(--muted-foreground))" }}
							/>
							<YAxis
								type="number"
								dataKey="y"
								name="Y"
								tickLine={false}
								tickMargin={10}
								axisLine={false}
								domain={[0, 1080]}
								reversed
								tick={{ fill: "hsl(var(--muted-foreground))" }}
							/>
							<ChartTooltip
								content={
									<ChartTooltipContent
										labelFormatter={(value) =>
											`Position: (${value.x}, ${value.y})`
										}
									/>
								}
							/>
							<Scatter name="Interactions" data={data}>
								{data.map((entry) => (
									<Cell
										key={`cell-${entry.x}-${entry.y}`}
										fill={getHeatmapColor(entry.value, maxValue)}
									/>
								))}
							</Scatter>
						</ScatterChart>
					</ResponsiveContainer>
				</ChartContainer>
			</Card>

			<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
				<Card className="p-4">
					<div className="text-sm text-muted-foreground">
						Total Interactions
					</div>
					<div className="text-2xl font-bold">
						{data.reduce((sum, item) => sum + item.value, 0)}
					</div>
				</Card>
				<Card className="p-4">
					<div className="text-sm text-muted-foreground">Peak Density</div>
					<div className="text-2xl font-bold">{maxValue}</div>
				</Card>
				<Card className="p-4">
					<div className="text-sm text-muted-foreground">Unique Points</div>
					<div className="text-2xl font-bold">{data.length}</div>
				</Card>
			</div>
		</div>
	);
}
