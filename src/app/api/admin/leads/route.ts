import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { leads, contactSubmissions, leadActivities } from "@/lib/db/schema";
import { desc, eq, sql } from "drizzle-orm";

export async function GET(request: NextRequest) {
  try {
    // Fetch all leads with their latest submission
    const allLeads = await db
      .select({
        id: leads.id,
        name: leads.name,
        email: leads.email,
        company: leads.company,
        status: leads.status,
        score: leads.score,
        source: leads.source,
        createdAt: leads.createdAt,
        lastContactedAt: leads.lastContactedAt,
        nextFollowUpAt: leads.nextFollowUpAt,
      })
      .from(leads)
      .orderBy(desc(leads.createdAt));

    // Fetch latest submission for each lead to get message
    const leadsWithMessages = await Promise.all(
      allLeads.map(async (lead) => {
        const submission = await db
          .select({
            message: contactSubmissions.message,
          })
          .from(contactSubmissions)
          .where(eq(contactSubmissions.leadId, lead.id))
          .orderBy(desc(contactSubmissions.createdAt))
          .limit(1);

        const activities = await db
          .select()
          .from(leadActivities)
          .where(eq(leadActivities.leadId, lead.id))
          .orderBy(desc(leadActivities.createdAt))
          .limit(10);

        return {
          ...lead,
          message: submission[0]?.message || null,
          activities,
        };
      })
    );

    // Calculate stats
    const stats = {
      total: allLeads.length,
      new: allLeads.filter(l => l.status === "new").length,
      qualified: allLeads.filter(l => l.status === "qualified").length,
      won: allLeads.filter(l => l.status === "won").length,
      conversionRate: allLeads.length > 0 
        ? (allLeads.filter(l => l.status === "won").length / allLeads.length) * 100 
        : 0,
    };

    return NextResponse.json({
      leads: leadsWithMessages,
      stats,
    });
  } catch (error) {
    console.error("Error fetching leads:", error);
    return NextResponse.json(
      { error: "Failed to fetch leads" },
      { status: 500 }
    );
  }
}