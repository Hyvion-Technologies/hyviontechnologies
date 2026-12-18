import { NextResponse } from "next/server";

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
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { delivered: false, message: "Too many requests. Please try again in a minute." },
        { status: 429 }
      );
    }

    const body = (await request.json()) as { email?: string; website?: string };
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json(
        { delivered: false, message: "Spam submission detected." },
        { status: 400 }
      );
    }

    const email = body.email?.trim() || "";

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 180) {
      return NextResponse.json(
        { delivered: false, message: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (!webhookUrl) {
      return NextResponse.json(
        {
          delivered: false,
          configured: false,
          message:
            "Email validated, but live newsletter delivery is not configured yet. Add CONTACT_WEBHOOK_URL in .env.local to enable subscriptions.",
        },
        { status: 503 }
      );
    }

    const forwardRes = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        source: "Hyvion Technologies Newsletter",
        type: "newsletter-subscription",
        email,
        submittedAt: new Date().toISOString(),
      }),
    });

    if (!forwardRes.ok) {
      return NextResponse.json(
        { delivered: false, configured: true, message: "Subscription delivery failed. Please try again." },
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
