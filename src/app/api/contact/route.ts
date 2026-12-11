import { NextResponse } from "next/server";

interface ContactPayload {
  type?: string;
  fullName?: string;
  email?: string;
  phone?: string;
  service?: string;
  budget?: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const fullName = body.fullName?.trim() || "";
    const email = body.email?.trim() || "";
    const message = body.message?.trim() || "";

    if (fullName.length < 2) {
      return NextResponse.json(
        { delivered: false, message: "Full name is required." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { delivered: false, message: "A valid email address is required." },
        { status: 400 }
      );
    }

    if (message.length < 10) {
      return NextResponse.json(
        { delivered: false, message: "Please include a brief message (at least 10 characters)." },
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
            "Your inquiry passed validation, but live email delivery is not configured yet. Configure CONTACT_WEBHOOK_URL in .env.local to activate automated forwarding.",
        },
        { status: 503 }
      );
    }

    const forwardRes = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        source: "Hyvion Technologies Website",
        type: body.type || "project-inquiry",
        fullName,
        email,
        phone: body.phone?.trim() || "",
        service: body.service?.trim() || "",
        budget: body.budget?.trim() || "",
        message,
        submittedAt: new Date().toISOString(),
      }),
    });

    if (!forwardRes.ok) {
      return NextResponse.json(
        {
          delivered: false,
          configured: true,
          message: "The email delivery webhook returned an error. Please try again or email us directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      delivered: true,
      configured: true,
      message: "Thank you. Your inquiry has been delivered to Hyvion Technologies.",
    });
  } catch {
    return NextResponse.json(
      { delivered: false, message: "Invalid request payload." },
      { status: 400 }
    );
  }
}
