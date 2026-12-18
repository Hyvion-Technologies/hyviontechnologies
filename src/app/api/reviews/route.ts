import { NextResponse } from "next/server";
import { reviewSchema } from "@/lib/validation";
import { deliverSubmission } from "@/lib/email";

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

    const rawBody = await request.json();
    const parsed = reviewSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        {
          delivered: false,
          message:
            parsed.error.issues[0]?.message ||
            "Please check all required review fields.",
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    if (data.website && data.website.trim().length > 0) {
      return NextResponse.json(
        { delivered: false, message: "Submission rejected." },
        { status: 400 }
      );
    }

    const submittedAt = new Date().toISOString();
    const result = await deliverSubmission({
      subject: `Client Review (${data.rating}/5): ${data.project} — ${data.clientName}`,
      replyTo: data.email,
      text: [
        `Client Name: ${data.clientName}`,
        `Role & Company: ${data.roleCompany}`,
        `Email (Verification): ${data.email}`,
        `Project: ${data.project}`,
        `Rating: ${data.rating} / 5`,
        `Submitted At: ${submittedAt}`,
        ``,
        `Feedback:`,
        data.feedback,
      ].join("\n"),
      payload: {
        source: "Hyvion Technologies Client Review",
        type: "client-review",
        ...data,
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
      message: "Thank you for your review! Our team will verify and publish it shortly.",
    });
  } catch {
    return NextResponse.json(
      { delivered: false, message: "Invalid request payload." },
      { status: 400 }
    );
  }
}
