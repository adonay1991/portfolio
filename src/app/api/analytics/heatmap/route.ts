import { NextResponse } from "next/server";
import { getDB } from "@/lib/db";
import { events } from "@/lib/db/schema";
import { eq, and, gte } from "drizzle-orm";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const timeRange = searchParams.get("timeRange") || "24h";
    const type = searchParams.get("type") || "click";

    const db = getDB();

    // Calcular la fecha límite según el rango de tiempo
    const now = new Date();
    let startDate = new Date();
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

    // Obtener eventos de interacción
    const results = await db
      .select({
        x: events.data.x,
        y: events.data.y,
      })
      .from(events)
      .where(
        and(
          eq(events.type, "heatmap_interaction"),
          eq(events.data.type, type),
          gte(events.timestamp, startDate)
        )
      );

    return NextResponse.json({ results });
  } catch (error) {
    console.error("Error fetching heatmap data:", error);
    return NextResponse.json(
      { error: "Failed to fetch heatmap data" },
      { status: 500 }
    );
  }
} 