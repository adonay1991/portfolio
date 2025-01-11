import { NextResponse } from "next/server";
import { getDB } from "@/lib/db";
import { events } from "@/lib/db/schema";
import { eq, and, gte } from "drizzle-orm";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const timeRange = searchParams.get("timeRange") || "24h";
    const metric = searchParams.get("metric") || "FCP";

    const db = getDB();

    // Calcular la fecha límite según el rango de tiempo
    const now = new Date();
    const startDate = new Date();
    switch (timeRange) {
      case "7d":
        startDate.setDate(now.getDate() - 7);
        break;
      case "30d":
        startDate.setDate(now.getDate() - 30);
        break;
      default: // 24h
        startDate.setDate(now.getDate() - 1);
    }

    // Obtener métricas de rendimiento
    const results = await db
      .select({
        timestamp: events.timestamp,
        value: events.data.value,
        rating: events.data.rating,
      })
      .from(events)
      .where(
        and(
          eq(events.type, "performance_metric"),
          eq(events.data.name, metric),
          gte(events.timestamp, startDate)
        )
      );

    return NextResponse.json({ results });
  } catch (error) {
    console.error("Error fetching performance data:", error);
    return NextResponse.json(
      { error: "Failed to fetch performance data" },
      { status: 500 }
    );
  }
} 