import { NextResponse } from "next/server";
import { getDB } from "@/lib/db";
import { events } from "@/lib/db/schema";

export async function POST(request: Request) {
  try {
    const db = getDB();
    const { events: analyticsEvents } = await request.json();

    // Insertar eventos en la base de datos
    await db.insert(events).values(analyticsEvents);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error saving analytics events:", error);
    return NextResponse.json(
      { error: "Failed to save analytics events" },
      { status: 500 }
    );
  }
} 