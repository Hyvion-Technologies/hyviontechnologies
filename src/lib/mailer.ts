import { Resend } from "resend";
import { SITE_CONFIG } from "@/data/site";

export interface DeliveryResult {
  delivered: boolean;
  configured: boolean;
  provider?: "resend" | "webhook";
  error?: string;
}

interface MailPayload {
  subject: string;
  replyTo?: string;
  text: string;
  webhookPayload: Record<string, unknown>;
}

export async function deliverSubmission(
  payload: MailPayload
): Promise<DeliveryResult> {
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
  const toEmail =
    process.env.CONTACT_TO_EMAIL?.trim() || SITE_CONFIG.contact.email;
  const fromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "Hyvion Technologies <onboarding@resend.dev>";

  if (resendKey) {
    try {
      const resend = new Resend(resendKey);
      const { error } = await resend.emails.send({
        from: fromEmail,
        to: [toEmail],
        replyTo: payload.replyTo,
        subject: payload.subject,
        text: payload.text,
      });

      if (error) {
        return {
          delivered: false,
          configured: true,
          provider: "resend",
          error: error.message || "Email provider rejected the message.",
        };
      }

      return { delivered: true, configured: true, provider: "resend" };
    } catch (err) {
      return {
        delivered: false,
        configured: true,
        provider: "resend",
        error:
          err instanceof Error
            ? err.message
            : "Unexpected error contacting Resend.",
      };
    }
  }

  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload.webhookPayload),
      });
      if (!res.ok) {
        return {
          delivered: false,
          configured: true,
          provider: "webhook",
          error: `Webhook responded with HTTP ${res.status}.`,
        };
      }
      return { delivered: true, configured: true, provider: "webhook" };
    } catch {
      return {
        delivered: false,
        configured: true,
        provider: "webhook",
        error: "Unable to reach delivery webhook.",
      };
    }
  }

  return {
    delivered: false,
    configured: false,
  };
}
