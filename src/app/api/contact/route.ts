import { NextRequest, NextResponse } from "next/server";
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

    // Send notification email to you
    if (resend) {
      try {
          await resend.emails.send({
            from: "Contact Form <noreply@adonayrodriguez.com>",
            to: process.env.NOTIFICATION_EMAIL || "contact@adonayrodriguez.com",
            subject: `New Contact: ${name} ${company ? `from ${company}` : ""}`,
            html: `
              <h2>New Contact Form Submission</h2>
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Email:</strong> ${email}</p>
              ${company ? `<p><strong>Company:</strong> ${company}</p>` : ""}
              <p><strong>Message:</strong></p>
              <p>${message.replace(/\n/g, "<br>")}</p>
            `,
          });

          // Send confirmation email to the lead
          await resend.emails.send({
            from: "Adonay Rodriguez <hello@adonayrodriguez.com>",
            to: email,
            subject: "Thanks for reaching out",
            html: `
              <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2 style="color: #333;">Hi ${name},</h2>
                <p style="color: #666; line-height: 1.6;">
                  Thanks for getting in touch. I've received your message and will review it carefully.
                </p>
                <p style="color: #666; line-height: 1.6;">
                  I typically respond within 24-48 hours.
                </p>
                <p style="color: #666; line-height: 1.6;">
                  Best,<br>
                  Adonay
                </p>
              </div>
            `,
          });
      } catch (emailError) {
          console.error("Error sending email:", emailError);
          // Continue to return success to the user, but log the error
      }
    } else {
      console.log("Resend not configured - skipping email notifications");
    }

    return NextResponse.json({ 
      success: true,
      message: "Thank you for your message. I'll be in touch soon."
    });

  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({ status: "Contact API is running" });
}
