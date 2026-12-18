import { NextResponse } from "next/server";

interface ContactPayload {
  type?: string;
  fullName?: string;
  email?: string;
  phone?: string;
  service?: string;
  budget?: string;
  message?: string;
  website?: string; // Honeypot field
}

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
        { delivered: false, message: "Too many requests. Please wait a minute before trying again." },
        { status: 429 }
      );
    }

    const body = (await request.json()) as ContactPayload;

    // Honeypot check: silently reject automated bots without forwarding
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json(
        { delivered: false, message: "Spam submission detected." },
        { status: 400 }
      );
    }

    const fullName = body.fullName?.trim() || "";
    const email = body.email?.trim() || "";
    const phone = body.phone?.trim() || "";
    const message = body.message?.trim() || "";
    const isCareer = body.type === "career-application";

    if (fullName.length < 2 || fullName.length > 120) {
      return NextResponse.json(
        { delivered: false, message: "Please provide a valid full name (2–120 characters)." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 180) {
      return NextResponse.json(
        { delivered: false, message: "A valid email address is required." },
        { status: 400 }
      );
    }

    if (phone && phone !== "Not provided") {
      const digitsOnly = phone.replace(/\D/g, "");
      if (!/^[+\d()\s.-]{7,25}$/.test(phone) || digitsOnly.length < 7 || digitsOnly.length > 15) {
        return NextResponse.json(
          { delivered: false, message: "Please provide a valid phone number." },
          { status: 400 }
        );
      }
    }

    if (message.length < 10 || message.length > 5000) {
      return NextResponse.json(
        { delivered: false, message: "Please include a message between 10 and 5,000 characters." },
        { status: 400 }
      );
    }

    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (!webhookUrl) {
      return NextResponse.json(
        {
          delivered: false,
          configured: false,
          message: isCareer
            ? "Your application passed validation, but live email delivery is not configured yet. Configure CONTACT_WEBHOOK_URL in .env.local to activate automated forwarding."
            : "Your inquiry passed validation, but live email delivery is not configured yet. Configure CONTACT_WEBHOOK_URL in .env.local to activate automated forwarding.",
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
        phone,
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
      message: isCareer
        ? "Thank you. Your application has been delivered to Hyvion Technologies."
        : "Thank you. Your inquiry has been delivered to Hyvion Technologies.",
    });
  } catch {
    return NextResponse.json(
      { delivered: false, message: "Invalid request payload." },
      { status: 400 }
    );
  }
}
