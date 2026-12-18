import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation";
import { deliverSubmission } from "@/lib/email";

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

    const rawBody = await request.json();
    const parsed = contactSchema.safeParse(rawBody);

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

    const data = parsed.data;

    // Honeypot check: reject automated bots cleanly
    if (data.website && data.website.trim().length > 0) {
      return NextResponse.json(
        { delivered: false, message: "Submission rejected." },
        { status: 400 }
      );
    }

    const submittedAt = new Date().toISOString();
    const result = await deliverSubmission({
      subject: `New Project Inquiry: ${data.service} — ${data.fullName}`,
      replyTo: data.email,
      text: [
        `Source: Hyvion Technologies Website`,
        `Full Name: ${data.fullName}`,
        `Email: ${data.email}`,
        `Phone / WhatsApp: ${data.phone || "Not provided"}`,
        `Service: ${data.service}`,
        `Budget Range: ${data.budget}`,
        `Timeline: ${data.timeline}`,
        `Submitted At: ${submittedAt}`,
        ``,
        `Project Details:`,
        data.message,
      ].join("\n"),
      payload: {
        source: "Hyvion Technologies Website",
        type: "project-inquiry",
        fullName: data.fullName,
        email: data.email,
        phone: data.phone || "Not provided",
        service: data.service,
        budget: data.budget,
        timeline: data.timeline,
        message: data.message,
        submittedAt,
      },
    });

    if (!result.configured) {
      return NextResponse.json(
        {
          delivered: false,
          configured: false,
          message: result.error,
        },
        { status: 503 }
      );
    }

    if (!result.delivered) {
      return NextResponse.json(
        {
          delivered: false,
          configured: true,
          message: result.error,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      delivered: true,
      configured: true,
      message:
        "Thank you! Your project inquiry has been sent to Hyvion Technologies. We'll respond within 24 hours.",
    });
  } catch {
    return NextResponse.json(
      { delivered: false, message: "Invalid request payload." },
      { status: 400 }
    );
  }
}
