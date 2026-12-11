import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { email?: string };
    const email = body.email?.trim() || "";

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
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
