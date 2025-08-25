import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { leads, leadActivities, emailTemplates } from "@/lib/db/schema";
import { eq, and, lte, isNull, or } from "drizzle-orm";
import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

// This should be called via a cron job (e.g., Vercel Cron or external service)
// Schedule: Every day at 9 AM
export async function GET(request: NextRequest) {
  try {
    // Check for authorization header (for security)
    const authHeader = request.headers.get("authorization");
    if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const now = new Date();
    const results = {
      followUpsSent: 0,
      remindersSent: 0,
      errors: [] as string[],
    };

    // 1. Find leads that need follow-up
    const leadsNeedingFollowUp = await db
      .select()
      .from(leads)
      .where(
        and(
          lte(leads.nextFollowUpAt, now),
          eq(leads.status, "new")
        )
      );

    // 2. Send follow-up emails
    for (const lead of leadsNeedingFollowUp) {
      try {
        // Check how many days since creation
        const daysSinceCreation = Math.floor(
          (now.getTime() - new Date(lead.createdAt).getTime()) / (1000 * 60 * 60 * 24)
        );

        let emailSubject = "";
        let emailBody = "";

        if (daysSinceCreation === 2) {
          // 2-day follow-up
          emailSubject = "Following up on your inquiry";
          emailBody = `
            <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px;">
              <h2>Hi ${lead.name},</h2>
              <p>I wanted to follow up on your recent inquiry about AI engineering services.</p>
              <p>I've reviewed your message and would love to discuss how I can help with your project. Are you available for a brief call this week?</p>
              <p>Here are a few times that work for me:</p>
              <ul>
                <li>Tomorrow at 2 PM CET</li>
                <li>Thursday at 10 AM CET</li>
                <li>Friday at 3 PM CET</li>
              </ul>
              <p>Let me know what works best for you, or feel free to suggest an alternative time.</p>
              <p>Best,<br>Petru</p>
            </div>
          `;
        } else if (daysSinceCreation === 7) {
          // 7-day follow-up
          emailSubject = "Quick check-in";
          emailBody = `
            <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px;">
              <h2>Hi ${lead.name},</h2>
              <p>I understand you might be busy or priorities may have shifted.</p>
              <p>If you're still interested in discussing AI solutions for your project, I'm here to help. If not, no worries at all - I'll close this conversation for now.</p>
              <p>Either way, feel free to reach out anytime in the future if you need assistance with AI engineering.</p>
              <p>Best,<br>Petru</p>
            </div>
          `;
        } else if (daysSinceCreation === 30) {
          // 30-day follow-up (final)
          emailSubject = "Closing the loop";
          emailBody = `
            <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px;">
              <h2>Hi ${lead.name},</h2>
              <p>It's been a month since you reached out, and I wanted to send one final note.</p>
              <p>If your project needs have evolved or you'd like to explore AI solutions in the future, I'm always happy to chat.</p>
              <p>In the meantime, you might find value in my blog where I share insights from real AI implementations.</p>
              <p>Wishing you success with your projects!</p>
              <p>Best,<br>Petru</p>
            </div>
          `;

          // Mark lead as lost after final follow-up
          await db
            .update(leads)
            .set({ 
              status: "lost",
              updatedAt: now,
            })
            .where(eq(leads.id, lead.id));
        }

        if (emailSubject && emailBody && resend) {
          await resend.emails.send({
            from: "Petru Arakiss <hello@petruarakiss.com>",
            to: lead.email,
            subject: emailSubject,
            html: emailBody,
          });

          // Log activity
          await db.insert(leadActivities).values({
            leadId: lead.id,
            type: "follow_up_sent",
            subject: emailSubject,
            description: `Automated ${daysSinceCreation}-day follow-up sent`,
          });

          // Update next follow-up date
          let nextFollowUp = null;
          if (daysSinceCreation === 2) {
            nextFollowUp = new Date(now.getTime() + 5 * 24 * 60 * 60 * 1000); // 5 days later (day 7)
          } else if (daysSinceCreation === 7) {
            nextFollowUp = new Date(now.getTime() + 23 * 24 * 60 * 60 * 1000); // 23 days later (day 30)
          }

          if (nextFollowUp) {
            await db
              .update(leads)
              .set({ 
                nextFollowUpAt: nextFollowUp,
                lastContactedAt: now,
                updatedAt: now,
              })
              .where(eq(leads.id, lead.id));
          }

          results.followUpsSent++;
        }
      } catch (error: any) {
        results.errors.push(`Failed to send follow-up to ${lead.email}: ${error.message}`);
      }
    }

    // 3. Send internal reminders for qualified leads without recent contact
    const qualifiedLeadsNeedingAttention = await db
      .select()
      .from(leads)
      .where(
        and(
          eq(leads.status, "qualified"),
          or(
            isNull(leads.lastContactedAt),
            lte(leads.lastContactedAt, new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000)) // 3 days
          )
        )
      );

    if (qualifiedLeadsNeedingAttention.length > 0 && resend) {
      const reminderList = qualifiedLeadsNeedingAttention
        .map(lead => `- ${lead.name} (${lead.email}) - ${lead.company || "No company"}`)
        .join("\n");

      await resend.emails.send({
        from: "CRM System <noreply@petruarakiss.com>",
        to: process.env.NOTIFICATION_EMAIL || "contact@petruarakiss.com",
        subject: `Action Required: ${qualifiedLeadsNeedingAttention.length} qualified leads need attention`,
        html: `
          <h2>Qualified Leads Requiring Follow-up</h2>
          <p>The following qualified leads haven't been contacted in over 3 days:</p>
          <pre>${reminderList}</pre>
          <p><a href="${process.env.NEXT_PUBLIC_BASE_URL}/admin/leads">View in Dashboard</a></p>
        `,
      });

      results.remindersSent = qualifiedLeadsNeedingAttention.length;
    }

    return NextResponse.json({
      success: true,
      results,
      timestamp: now.toISOString(),
    });

  } catch (error) {
    console.error("Cron job error:", error);
    return NextResponse.json(
      { error: "Cron job failed", details: error },
      { status: 500 }
    );
  }
}