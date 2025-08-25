import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { leads, leadActivities } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const body = await request.json();
    const { status, notes, nextFollowUpAt } = body;

    const updateData: any = {
      updatedAt: new Date(),
    };

    if (status) {
      updateData.status = status;
      
      // Log status change
      await db.insert(leadActivities).values({
        leadId: id,
        type: "status_changed",
        subject: `Status changed to ${status}`,
        description: `Lead status updated to ${status}`,
      });

      // Set last contacted date for certain statuses
      if (["contacted", "qualified", "proposal", "negotiation"].includes(status)) {
        updateData.lastContactedAt = new Date();
      }
    }

    if (notes !== undefined) {
      updateData.notes = notes;
    }

    if (nextFollowUpAt !== undefined) {
      updateData.nextFollowUpAt = nextFollowUpAt ? new Date(nextFollowUpAt) : null;
    }

    await db
      .update(leads)
      .set(updateData)
      .where(eq(leads.id, id));

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error updating lead:", error);
    return NextResponse.json(
      { error: "Failed to update lead" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    await db.delete(leads).where(eq(leads.id, id));
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting lead:", error);
    return NextResponse.json(
      { error: "Failed to delete lead" },
      { status: 500 }
    );
  }
}