import { NextResponse } from "next/server";
import { getDB } from "@/lib/db";
import { events } from "@/lib/db/schema";
import { eq, and, gte } from "drizzle-orm";
import { sql } from "drizzle-orm";

interface HeatmapData {
  x: number;
  y: number;
  type: string;
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const timeRange = searchParams.get("timeRange") || "24h";
    const type = searchParams.get("type") || "click";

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
      return date;
    })();

    // Get interaction events
    const rawResults = await db
      .select({
        data: events.data,
      })
      .from(events)
      .where(
        and(
          eq(events.type, "heatmap_interaction"),
          sql`${events.data}->>'type' = ${type}::text`,
          gte(events.timestamp, startDate)
        )
      );

    // Process results and ensure data exists
    const results = rawResults
      .map(result => {
        const data = result.data as HeatmapData | null;
        if (!data || typeof data.x !== 'number' || typeof data.y !== 'number') {
          return null;
        }
        return {
          x: data.x,
          y: data.y
        };
      })
      .filter((item): item is { x: number; y: number } => item !== null);

    return NextResponse.json({ results });
  } catch (error) {
    console.error("Error fetching heatmap data:", error);
    return NextResponse.json(
      { error: "Failed to fetch heatmap data" },
      { status: 500 }
    );
  }
} 