import { useEffect, useState } from "react";
import { db } from "@/db";
import { interactions } from "@/db/schema";
import { desc, sql } from "drizzle-orm";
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
		label: "Interactions",
		color: "hsl(var(--chart-1))",
	},
};

export function HeatmapView() {
	const [data, setData] = useState<HeatmapData[]>([]);
	const [timeRange, setTimeRange] = useState("24h");
	const [interactionType, setInteractionType] = useState("click");

	useEffect(() => {
		async function fetchData() {
			const timeFilter = {
				"24h": sql`timestamp > NOW() - INTERVAL '24 hours'`,
				"7d": sql`timestamp > NOW() - INTERVAL '7 days'`,
				"30d": sql`timestamp > NOW() - INTERVAL '30 days'`,
			}[timeRange];

			const results = await db
				.select({
					x: interactions.x,
					y: interactions.y,
				})
				.from(interactions)
				.where(sql`${interactions.type} = ${interactionType} AND ${timeFilter}`)
				.orderBy(desc(interactions.timestamp));

			// Agregar los puntos al heatmap
			const heatmapData: HeatmapData[] = [];
			const pointCounts = new Map<string, number>();

			for (const point of results) {
				const key = `${point.x},${point.y}`;
				pointCounts.set(key, (pointCounts.get(key) || 0) + 1);
			}

			for (const [key, count] of pointCounts.entries()) {
				const [x, y] = key.split(",").map(Number);
				heatmapData.push({ x, y, value: count });
			}

			setData(heatmapData);
		}

		fetchData();
	}, [timeRange, interactionType]);

	return (
		<div className="space-y-4">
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

			<Card className="p-4">
				<ChartContainer config={chartConfig} className="h-[400px]">
					<ScatterChart data={data} accessibilityLayer>
						<CartesianGrid strokeDasharray="3 3" vertical={false} />
						<XAxis
							type="number"
							dataKey="x"
							name="X"
							tickLine={false}
							tickMargin={10}
							axisLine={false}
							domain={[0, 1920]}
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
						<Scatter
							name="Interactions"
							data={data}
							fill="var(--color-interactions)"
							fillOpacity={0.6}
						/>
					</ScatterChart>
				</ChartContainer>
			</Card>
		</div>
	);
}
