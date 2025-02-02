import { NextResponse } from "next/server";
import { getDB } from "@/lib/db";
import { events } from "@/lib/db/schema";
import { z } from "zod";
import type { EventType } from "@/lib/analytics/types";

const analyticsEventSchema = z.object({
  id: z.string().optional(),
  leadId: z.string().optional(),
  sessionId: z.string(),
  type: z.enum([
    "pageview",
    "click",
    "form_start",
    "form_step",
    "form_complete",
    "form_abandon",
    "blog_read",
    "blog_scroll",
    "blog_engagement",
    "blog_complete",
    "heatmap_interaction",
    "performance_metric",
    "performance_navigation",
    "performance_resources",
    "custom",
    "identify"
  ] as const satisfies readonly EventType[]),
  page: z.string().optional(),
  data: z.record(z.unknown()).optional(),
  timestamp: z.date().optional()
});

const analyticsEventsSchema = z.object({
  events: z.array(analyticsEventSchema)
});

export async function POST(request: Request) {
  try {
    const db = getDB();
    const body = await request.json();
    
    // Validar el formato de los eventos
    const { events: analyticsEvents } = analyticsEventsSchema.parse(body);

    console.log("Received analytics events:", analyticsEvents);

    // Insertar eventos en la base de datos
    const result = await db.insert(events).values(analyticsEvents);
    console.log("Events inserted successfully:", result);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error saving analytics events:", error);
    
    if (error instanceof Error) {
      console.error("Error details:", {
        name: error.name,
        message: error.message,
        stack: error.stack
      });
    } else {
      console.error("Unknown error type:", error);
    }

    // Si es un error de validación de Zod, devolver un error 400
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid request format", details: error.errors },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
} 