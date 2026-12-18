import { NextResponse } from "next/server";
import { newsletterSchema } from "@/lib/validation";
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
          message: "Too many requests. Please try again in a minute.",
        },
        { status: 429 }
      );
    }

    const rawBody = await request.json();
    const parsed = newsletterSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        {
          delivered: false,
          message:
            parsed.error.issues[0]?.message ||
            "Please provide a valid email address.",
        },
        { status: 400 }
      );
    }

    const { email, website } = parsed.data;
    if (website && website.trim().length > 0) {
      return NextResponse.json(
        { delivered: false, message: "Submission rejected." },
        { status: 400 }
      );
    }

    const submittedAt = new Date().toISOString();
    const result = await deliverSubmission({
      subject: `Newsletter Subscription: ${email}`,
      replyTo: email,
      text: `New newsletter subscriber on Hyvion Technologies:\n\nEmail: ${email}\nSubscribed At: ${submittedAt}`,
      payload: {
        source: "Hyvion Technologies Newsletter",
        type: "newsletter-subscription",
        email,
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
      message: "Thank you for subscribing to Hyvion Technologies insights.",
    });
  } catch {
    return NextResponse.json(
      { delivered: false, message: "Invalid request payload." },
      { status: 400 }
    );
  }
}
