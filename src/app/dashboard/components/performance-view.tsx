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
	LineChart,
	Line,
	XAxis,
	YAxis,
	CartesianGrid,
	ResponsiveContainer,
	Area,
	AreaChart,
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

interface ApiResponse {
	results: {
		timestamp: string;
		value: string | number;
		rating: string;
	}[];
}

const METRIC_NAMES = {
	FCP: "First Contentful Paint",
	LCP: "Largest Contentful Paint",
	FID: "First Input Delay",
	CLS: "Cumulative Layout Shift",
	TTFB: "Time to First Byte",
};

const METRIC_DESCRIPTIONS = {
	FCP: "Time until the first content is painted on the screen",
	LCP: "Time until the largest content element is visible",
	FID: "Time from first interaction to response",
	CLS: "Cumulative score of unexpected layout shifts",
	TTFB: "Time until the first byte is received",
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

const getRatingColor = (rating: string) => {
	switch (rating.toLowerCase()) {
		case "good":
			return "text-green-500";
		case "needs-improvement":
			return "text-yellow-500";
		case "poor":
			return "text-red-500";
		default:
			return "text-muted-foreground";
	}
};

export function PerformanceView() {
	const [data, setData] = useState<MetricData[]>([]);
	const [timeRange, setTimeRange] = useState("24h");
	const [metricName, setMetricName] = useState("FCP");
	const [isLoading, setIsLoading] = useState(false);

	useEffect(() => {
		async function fetchData() {
			try {
				setIsLoading(true);
				const response = await fetch(
					`/api/analytics/performance?timeRange=${timeRange}&metric=${metricName}`,
				);
				const { results } = (await response.json()) as ApiResponse;

				setData(
					results.map((r) => ({
						...r,
						timestamp: r.timestamp,
						value: Number(r.value),
					})),
				);
			} catch (error) {
				console.error("Error fetching performance data:", error);
			} finally {
				setIsLoading(false);
			}
		}

		fetchData();
	}, [timeRange, metricName]);

	const averageValue =
		data.length > 0
			? data.reduce((sum, item) => sum + item.value, 0) / data.length
			: 0;

	const ratings = data.reduce(
		(acc, curr) => {
			acc[curr.rating] = (acc[curr.rating] || 0) + 1;
			return acc;
		},
		{} as Record<string, number>,
	);

	return (
		<div className="space-y-4">
			<div className="flex items-center justify-between">
				<div>
					<h2 className="text-2xl font-semibold tracking-tight">
						{METRIC_NAMES[metricName as keyof typeof METRIC_NAMES]}
					</h2>
					<p className="text-sm text-muted-foreground">
						{
							METRIC_DESCRIPTIONS[
								metricName as keyof typeof METRIC_DESCRIPTIONS
							]
						}
					</p>
				</div>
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
			</div>

			<div className="grid gap-4 grid-cols-1 md:grid-cols-4">
				<Card className="p-4 col-span-3">
					<div className={`${isLoading ? "opacity-50" : ""}`}>
						<ChartContainer config={chartConfig} className="h-[350px]">
							<ResponsiveContainer>
								<AreaChart data={data}>
									<defs>
										<linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
											<stop
												offset="5%"
												stopColor="hsl(var(--chart-1))"
												stopOpacity={0.3}
											/>
											<stop
												offset="95%"
												stopColor="hsl(var(--chart-1))"
												stopOpacity={0}
											/>
										</linearGradient>
									</defs>
									<CartesianGrid
										strokeDasharray="3 3"
										vertical={false}
										opacity={0.1}
									/>
									<XAxis
										dataKey="timestamp"
										tickLine={false}
										tickMargin={10}
										axisLine={false}
										tickFormatter={(value) =>
											new Date(value).toLocaleTimeString()
										}
										tick={{ fill: "hsl(var(--muted-foreground))" }}
									/>
									<YAxis
										tickLine={false}
										tickMargin={10}
										axisLine={false}
										tick={{ fill: "hsl(var(--muted-foreground))" }}
									/>
									<ChartTooltip
										content={
											<ChartTooltipContent
												labelFormatter={(value) =>
													new Date(value).toLocaleString()
												}
											/>
										}
									/>
									<ChartLegend content={<ChartLegendContent />} />
									<Area
										type="monotone"
										dataKey="value"
										name={METRIC_NAMES[metricName as keyof typeof METRIC_NAMES]}
										stroke="hsl(var(--chart-1))"
										fill="url(#colorValue)"
										strokeWidth={2}
									/>
								</AreaChart>
							</ResponsiveContainer>
						</ChartContainer>
					</div>
				</Card>

				<Card className="p-4">
					<div className="space-y-4">
						<div>
							<div className="text-sm text-muted-foreground">Average</div>
							<div className="text-2xl font-bold">
								{averageValue.toFixed(2)}ms
							</div>
						</div>

						<div className="space-y-2">
							<div className="text-sm text-muted-foreground">Distribution</div>
							{Object.entries(ratings).map(([rating, count]) => (
								<div
									key={rating}
									className="flex items-center justify-between text-sm"
								>
									<span className={getRatingColor(rating)}>
										{rating.toUpperCase()}
									</span>
									<span className="font-mono">
										{((count / data.length) * 100).toFixed(1)}%
									</span>
								</div>
							))}
						</div>
					</div>
				</Card>
			</div>
		</div>
	);
}
