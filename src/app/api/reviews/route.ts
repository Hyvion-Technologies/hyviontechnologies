import { NextResponse } from "next/server";
import { reviewSchema } from "@/lib/schemas";
import { deliverSubmission } from "@/lib/mailer";
import { SITE_CONFIG } from "@/data/site";

const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 8;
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
          message: "Too many submissions. Please wait a minute and try again.",
        },
        { status: 429 }
      );
    }

    const raw = await request.json();

    if (typeof raw?.website === "string" && raw.website.trim().length > 0) {
      return NextResponse.json(
        { delivered: false, message: "Spam submission detected." },
        { status: 400 }
      );
    }

    const parsed = reviewSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        {
          delivered: false,
          message:
            parsed.error.issues[0]?.message ||
            "Please check the review form fields.",
        },
        { status: 400 }
      );
    }

    const { clientName, roleCompany, email, project, rating, feedback } =
      parsed.data;
    const submittedAt = new Date().toISOString();

    const text = [
      `New Client Review — ${SITE_CONFIG.name}`,
      "",
      `Client: ${clientName}`,
      `Role & Company: ${roleCompany}`,
      `Verification Email: ${email}`,
      `Project: ${project}`,
      `Rating: ${rating} / 5`,
      "",
      "Feedback:",
      feedback,
      "",
      `Submitted at: ${submittedAt}`,
    ].join("\n");

    const result = await deliverSubmission({
      subject: `[Client Review ${rating}/5] ${project} — ${clientName}`,
      replyTo: email,
      text,
      webhookPayload: {
        source: "Hyvion Technologies Client Review",
        type: "client-review",
        clientName,
        roleCompany,
        email,
        project,
        rating,
        feedback,
        submittedAt,
      },
    });

    if (!result.configured) {
      return NextResponse.json(
        {
          delivered: false,
          configured: false,
          message: `Automated delivery is not configured yet (set RESEND_API_KEY in environment variables). You can send your review directly to ${SITE_CONFIG.contact.email}.`,
        },
        { status: 503 }
      );
    }

    if (!result.delivered) {
      return NextResponse.json(
        {
          delivered: false,
          configured: true,
          message: `Unable to forward your review right now. Please try again or email ${SITE_CONFIG.contact.email}.`,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      delivered: true,
      configured: true,
      message:
        "Thank you for your review! Our team will verify and publish it shortly.",
    });
  } catch {
    return NextResponse.json(
      { delivered: false, message: "Invalid request payload." },
      { status: 400 }
    );
  }
}
