import { NextResponse } from "next/server";

interface ReviewPayload {
  clientName?: string;
  roleCompany?: string;
  email?: string;
  project?: string;
  rating?: number;
  feedback?: string;
  website?: string; // Honeypot field
}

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
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { delivered: false, message: "Too many submissions. Please wait a minute and try again." },
        { status: 429 }
      );
    }

    const body = (await request.json()) as ReviewPayload;

    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json(
        { delivered: false, message: "Spam submission detected." },
        { status: 400 }
      );
    }

    const clientName = body.clientName?.trim() || "";
    const roleCompany = body.roleCompany?.trim() || "";
    const email = body.email?.trim() || "";
    const project = body.project?.trim() || "";
    const rating = Number(body.rating);
    const feedback = body.feedback?.trim() || "";

    if (clientName.length < 2 || clientName.length > 120) {
      return NextResponse.json(
        { delivered: false, message: "Please enter your full name." },
        { status: 400 }
      );
    }

    if (roleCompany.length < 2 || roleCompany.length > 140) {
      return NextResponse.json(
        { delivered: false, message: "Please include your role and company name." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 180) {
      return NextResponse.json(
        { delivered: false, message: "Please provide a valid email address for review verification." },
        { status: 400 }
      );
    }

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return NextResponse.json(
        { delivered: false, message: "Please select a rating between 1 and 5 stars." },
        { status: 400 }
      );
    }

    if (feedback.length < 20 || feedback.length > 3000) {
      return NextResponse.json(
        { delivered: false, message: "Please write at least 20 characters of project feedback." },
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
            "Your review passed validation, but automated delivery is not configured in this environment yet. Set CONTACT_WEBHOOK_URL in .env.local to receive client reviews automatically, or send it directly via email below.",
        },
        { status: 503 }
      );
    }

    const forwardRes = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        source: "Hyvion Technologies Client Review",
        type: "client-review",
        clientName,
        roleCompany,
        email,
        project,
        rating,
        feedback,
        submittedAt: new Date().toISOString(),
      }),
    });

    if (!forwardRes.ok) {
      return NextResponse.json(
        {
          delivered: false,
          configured: true,
          message: "Unable to forward your review right now. Please try again or email us directly.",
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
