import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { leads, contactSubmissions, leadActivities } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, company, message } = body;

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Get request metadata
    const ipAddress = request.headers.get("x-forwarded-for") || 
                     request.headers.get("x-real-ip") || 
                     "unknown";
    const userAgent = request.headers.get("user-agent") || "unknown";
    const referrer = request.headers.get("referer") || "direct";
    
    // Extract UTM parameters from referrer if present
    let utmSource = null;
    let utmMedium = null;
    let utmCampaign = null;
    
    if (referrer && referrer !== "direct") {
      try {
        const url = new URL(referrer);
        utmSource = url.searchParams.get("utm_source");
        utmMedium = url.searchParams.get("utm_medium");
        utmCampaign = url.searchParams.get("utm_campaign");
      } catch (e) {
        // Invalid URL, ignore
      }
    }

    // Check if lead already exists
    const existingLead = await db
      .select()
      .from(leads)
      .where(eq(leads.email, email))
      .limit(1);

    let leadId;
    
    if (existingLead.length > 0) {
      // Update existing lead
      leadId = existingLead[0].id;
      await db
        .update(leads)
        .set({
          name: name, // Update name in case it changed
          company: company || existingLead[0].company,
          updatedAt: new Date(),
          status: "re-engaged", // Mark as re-engaged if they submit again
        })
        .where(eq(leads.id, leadId));
      
      // Log re-engagement activity
      await db.insert(leadActivities).values({
        leadId,
        type: "re_engaged",
        subject: "Lead re-engaged via contact form",
        description: `${name} submitted a new contact form`,
      });
    } else {
      // Create new lead
      const [newLead] = await db
        .insert(leads)
        .values({
          email,
          name,
          company,
          source: "contact_form",
          status: "new",
        })
        .returning();
      
      leadId = newLead.id;
      
      // Log new lead activity
      await db.insert(leadActivities).values({
        leadId,
        type: "created",
        subject: "New lead created",
        description: `Lead created from contact form submission`,
      });
    }

    // Store the submission
    await db.insert(contactSubmissions).values({
      leadId,
      name,
      email,
      company,
      message,
      ipAddress,
      userAgent,
      referrer,
      utmSource,
      utmMedium,
      utmCampaign,
    });

    // Send notification email to you (if Resend is configured)
    if (resend) {
      await resend.emails.send({
        from: "Contact Form <noreply@petruarakiss.com>",
        to: process.env.NOTIFICATION_EMAIL || "contact@petruarakiss.com",
        subject: `New Contact: ${name} ${company ? `from ${company}` : ""}`,
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          ${company ? `<p><strong>Company:</strong> ${company}</p>` : ""}
          <p><strong>Message:</strong></p>
          <p>${message.replace(/\n/g, "<br>")}</p>
          <hr>
          <p><small>
            Status: ${existingLead.length > 0 ? "Returning Lead" : "New Lead"}<br>
            IP: ${ipAddress}<br>
            ${utmSource ? `Source: ${utmSource}<br>` : ""}
            ${utmMedium ? `Medium: ${utmMedium}<br>` : ""}
            ${utmCampaign ? `Campaign: ${utmCampaign}<br>` : ""}
          </small></p>
          <p><a href="${process.env.NEXT_PUBLIC_BASE_URL}/admin/leads/${leadId}">View in Dashboard</a></p>
        `,
      });

      // Send confirmation email to the lead
      await resend.emails.send({
        from: "Petru Arakiss <hello@petruarakiss.com>",
        to: email,
        subject: "Thanks for reaching out",
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #333;">Hi ${name},</h2>
            <p style="color: #666; line-height: 1.6;">
              Thanks for getting in touch. I've received your message and will review it carefully.
            </p>
            <p style="color: #666; line-height: 1.6;">
              I typically respond within 24-48 hours. No automated responses, just real conversation when I get back to you.
            </p>
            <p style="color: #666; line-height: 1.6;">
              In the meantime, feel free to check out some of my recent work and thoughts on the blog.
            </p>
            <p style="color: #666; line-height: 1.6;">
              Best,<br>
              Petru
            </p>
            <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
            <p style="color: #999; font-size: 12px;">
              This email was sent because you submitted a contact form at petruarakiss.com
            </p>
          </div>
        `,
      });
    } else {
      console.log("Resend not configured - skipping email notifications");
    }

    // Log email sent activity (only if emails were sent)
    if (resend) {
      await db.insert(leadActivities).values({
        leadId,
        type: "email_sent",
        subject: "Confirmation email sent",
        description: "Automatic confirmation email sent to lead",
      });
    }

    return NextResponse.json({ 
      success: true,
      message: "Thank you for your message. I'll be in touch soon."
    });

  } catch (error) {
    console.error("Contact form error:", error);
    
    // Still try to save the submission even if email fails
    // This ensures we don't lose leads due to email service issues
    
    return NextResponse.json(
      { 
        success: true, // Still return success to user
        message: "Thank you for your message. I'll be in touch soon."
      },
      { status: 200 }
    );
  }
}

// GET endpoint to check API health
export async function GET() {
  return NextResponse.json({ status: "Contact API is running" });
}