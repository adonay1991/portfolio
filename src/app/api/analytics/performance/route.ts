import { NextResponse } from "next/server";
import { getDB } from "@/lib/db";
import { events } from "@/lib/db/schema";
import { sql } from "drizzle-orm";

interface PerformanceResult {
  timestamp: Date;
  value: number;
  rating: "good" | "needs-improvement" | "poor";
}

const METRIC_THRESHOLDS = {
  FCP: { good: 1800, poor: 3000 }, // ms
  LCP: { good: 2500, poor: 4000 }, // ms
  FID: { good: 100, poor: 300 },   // ms
  CLS: { good: 0.1, poor: 0.25 },  // score
  TTFB: { good: 800, poor: 1800 }, // ms
};

function getRating(metric: string, value: number): "good" | "needs-improvement" | "poor" {
  const thresholds = METRIC_THRESHOLDS[metric as keyof typeof METRIC_THRESHOLDS];
  if (!thresholds) return "needs-improvement";
  
  if (value <= thresholds.good) return "good";
  if (value >= thresholds.poor) return "poor";
  return "needs-improvement";
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const timeRange = searchParams.get("timeRange") || "24h";
    const metric = searchParams.get("metric") || "FCP";

    const db = getDB();

    // Calculate time range
    const now = new Date();
    const startDate = (() => {
      const date = new Date();
      switch (timeRange) {
        case "7d":
          date.setDate(now.getDate() - 7);
          break;
        case "30d":
          date.setDate(now.getDate() - 30);
          break;
        default: // 24h
          date.setDate(now.getDate() - 1);
      }
      return date.toISOString();
    })();

    // Get performance metrics using raw SQL for complex aggregations
    const rawResults = await db.execute<{ timestamp: Date; value: number }>(sql`
      WITH ordered_events AS (
        SELECT 
          timestamp,
          (data->>'value')::float as value
        FROM ${events}
        WHERE type = 'performance'
        AND data->>'metric' = ${metric}
        AND timestamp >= ${startDate}::timestamp
        ORDER BY timestamp DESC
      )
      SELECT 
        date_trunc('hour', timestamp) as timestamp,
        PERCENTILE_CONT(0.75) WITHIN GROUP (ORDER BY value) as value
      FROM ordered_events
      GROUP BY date_trunc('hour', timestamp)
      ORDER BY timestamp DESC
    `);

    // Process results and add ratings
    const results: PerformanceResult[] = rawResults.map(row => ({
      timestamp: row.timestamp,
      value: row.value,
      rating: getRating(metric, row.value)
    }));

    return NextResponse.json({ results });
  } catch (error) {
    console.error("Error fetching performance data:", error);
    return NextResponse.json(
      { error: "Failed to fetch performance data" },
      { status: 500 }
    );
  }
} 