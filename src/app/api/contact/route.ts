import { NextResponse } from "next/server";
import { contactInquirySchema } from "@/lib/schemas";
import { deliverSubmission } from "@/lib/mailer";
import { SITE_CONFIG } from "@/data/site";

const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 10;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateBuckets.get(ip);
  if (!entry || now > entry.resetAt) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_MAX_REQUESTS;
}

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          delivered: false,
          message: "Too many requests. Please wait a minute before trying again.",
        },
        { status: 429 }
      );
    }

    const raw = await request.json();

    // Honeypot check
    if (typeof raw?.website === "string" && raw.website.trim().length > 0) {
      return NextResponse.json(
        { delivered: false, message: "Spam submission detected." },
        { status: 400 }
      );
    }

    const parsed = contactInquirySchema.safeParse(raw);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        {
          delivered: false,
          message: firstIssue?.message || "Please check all required fields.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { fullName, email, phone, service, budget, timeline, message } =
      parsed.data;

    const text = [
      `New Project Inquiry — ${SITE_CONFIG.name}`,
      "",
      `Name: ${fullName}`,
      `Email: ${email}`,
      `Phone / WhatsApp: ${phone || "Not provided"}`,
      `Service: ${service}`,
      `Budget Range: ${budget}`,
      `Timeline: ${timeline}`,
      "",
      "Project Details:",
      message,
      "",
      `Submitted at: ${new Date().toISOString()}`,
    ].join("\n");

    const result = await deliverSubmission({
      subject: `[Project Inquiry] ${service} — ${fullName}`,
      replyTo: email,
      text,
      webhookPayload: {
        source: "Hyvion Technologies Website",
        type: "project-inquiry",
        fullName,
        email,
        phone,
        service,
        budget,
        timeline,
        message,
        submittedAt: new Date().toISOString(),
      },
    });

    if (!result.configured) {
      return NextResponse.json(
        {
          delivered: false,
          configured: false,
          message: `Automated email delivery is not configured on this server yet (set RESEND_API_KEY in environment variables). You can email us directly at ${SITE_CONFIG.contact.email} or message us on WhatsApp.`,
        },
        { status: 503 }
      );
    }

    if (!result.delivered) {
      return NextResponse.json(
        {
          delivered: false,
          configured: true,
          message: `We could not deliver your inquiry right now. Please try again or email ${SITE_CONFIG.contact.email} directly.`,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      delivered: true,
      configured: true,
      message:
        "Thank you! Your project inquiry has been sent to Hyvion Technologies. We will reply within 24 hours.",
    });
  } catch {
    return NextResponse.json(
      { delivered: false, message: "Invalid request payload." },
      { status: 400 }
    );
  }
}
