import { useEffect, useState } from "react";
import { db } from "@/db";
import { performanceMetrics } from "@/db/schema";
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
	LineChart,
	Line,
	XAxis,
	YAxis,
	CartesianGrid,
	ResponsiveContainer,
} from "recharts";
import {
	ChartContainer,
	ChartTooltip,
	ChartTooltipContent,
	ChartLegend,
	ChartLegendContent,
	type ChartConfig,
} from "@/components/ui/chart";

interface MetricData {
	timestamp: string;
	value: number;
	rating: string;
}

const METRIC_NAMES = {
	FCP: "First Contentful Paint",
	LCP: "Largest Contentful Paint",
	FID: "First Input Delay",
	CLS: "Cumulative Layout Shift",
	TTFB: "Time to First Byte",
};

const chartConfig: ChartConfig = {
	value: {
		label: "Value",
		color: "hsl(var(--chart-1))",
	},
	rating: {
		label: "Rating",
		color: "hsl(var(--chart-2))",
	},
};

export function PerformanceView() {
	const [data, setData] = useState<MetricData[]>([]);
	const [timeRange, setTimeRange] = useState("24h");
	const [metricName, setMetricName] = useState("FCP");

	useEffect(() => {
		async function fetchData() {
			const timeFilter = {
				"24h": sql`timestamp > NOW() - INTERVAL '24 hours'`,
				"7d": sql`timestamp > NOW() - INTERVAL '7 days'`,
				"30d": sql`timestamp > NOW() - INTERVAL '30 days'`,
			}[timeRange];

			const results = await db
				.select({
					timestamp: performanceMetrics.timestamp,
					value: performanceMetrics.value,
					rating: performanceMetrics.rating,
				})
				.from(performanceMetrics)
				.where(
					sql`${performanceMetrics.name} = ${metricName} AND ${timeFilter}`,
				)
				.orderBy(desc(performanceMetrics.timestamp))
				.limit(100);

			setData(
				results.map((r) => ({
					...r,
					timestamp: r.timestamp.toISOString(),
					value: Number(r.value),
				})),
			);
		}

		fetchData();
	}, [timeRange, metricName]);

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

				<Select value={metricName} onValueChange={setMetricName}>
					<SelectTrigger className="w-[180px]">
						<SelectValue placeholder="Select metric" />
					</SelectTrigger>
					<SelectContent>
						{Object.entries(METRIC_NAMES).map(([key, label]) => (
							<SelectItem key={key} value={key}>
								{label}
							</SelectItem>
						))}
					</SelectContent>
				</Select>
			</div>

			<Card className="p-4">
				<ChartContainer config={chartConfig} className="h-[400px]">
					<LineChart data={data} accessibilityLayer>
						<CartesianGrid strokeDasharray="3 3" vertical={false} />
						<XAxis
							dataKey="timestamp"
							tickLine={false}
							tickMargin={10}
							axisLine={false}
							tickFormatter={(value) => new Date(value).toLocaleTimeString()}
						/>
						<YAxis tickLine={false} tickMargin={10} axisLine={false} />
						<ChartTooltip
							content={
								<ChartTooltipContent
									labelFormatter={(value) => new Date(value).toLocaleString()}
								/>
							}
						/>
						<ChartLegend content={<ChartLegendContent />} />
						<Line
							type="monotone"
							dataKey="value"
							name={METRIC_NAMES[metricName as keyof typeof METRIC_NAMES]}
							stroke="var(--color-value)"
							strokeWidth={2}
							dot={false}
						/>
					</LineChart>
				</ChartContainer>
			</Card>

			<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
				{Object.entries(
					data.reduce(
						(acc, curr) => {
							acc[curr.rating] = (acc[curr.rating] || 0) + 1;
							return acc;
						},
						{} as Record<string, number>,
					),
				).map(([rating, count]) => (
					<Card key={rating} className="p-4">
						<div className="text-sm text-muted-foreground">
							{rating.toUpperCase()}
						</div>
						<div className="text-2xl font-bold">{count}</div>
						<div className="text-sm text-muted-foreground">measurements</div>
					</Card>
				))}
			</div>
		</div>
	);
}
