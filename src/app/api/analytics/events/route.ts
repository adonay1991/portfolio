import { NextResponse } from "next/server";
import { getDB } from "@/lib/db";
import { events } from "@/lib/db/schema";

export async function POST(request: Request) {
  try {
    const db = getDB();
    const { events: analyticsEvents } = await request.json();

    console.log("Received analytics events:", analyticsEvents);

    // Insertar eventos en la base de datos
    const result = await db.insert(events).values(analyticsEvents);
    console.log("Events inserted successfully:", result);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error saving analytics events:", error);
    console.error("Error details:", {
      name: error.name,
      message: error.message,
      stack: error.stack
    });
    return NextResponse.json(
      { error: "Failed to save analytics events" },
      { status: 500 }
    );
  }
} 