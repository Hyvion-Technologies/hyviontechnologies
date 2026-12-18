import { SITE_CONFIG } from "@/data/site";

export interface EmailDeliveryInput {
  subject: string;
  replyTo?: string;
  text: string;
  payload: Record<string, unknown>;
}

export interface EmailDeliveryResult {
  delivered: boolean;
  configured: boolean;
  provider?: "resend" | "formspree" | "webhook";
  error?: string;
}

/**
 * Sends website form submissions via Resend (recommended), Formspree, or a custom webhook.
 * Never returns fake success when no delivery provider is configured.
 */
export async function deliverSubmission(
  input: EmailDeliveryInput
): Promise<EmailDeliveryResult> {
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const toEmail =
    process.env.CONTACT_TO_EMAIL?.trim() || SITE_CONFIG.contact.email;
  const fromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "Hyvion Technologies Website <onboarding@resend.dev>";

  if (resendKey) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: input.replyTo,
          subject: input.subject,
          text: input.text,
        }),
      });

      if (!res.ok) {
        return {
          delivered: false,
          configured: true,
          provider: "resend",
          error: "Email delivery service returned an error. Please try again or email us directly.",
        };
      }

      return { delivered: true, configured: true, provider: "resend" };
    } catch {
      return {
        delivered: false,
        configured: true,
        provider: "resend",
        error: "Unable to reach the email delivery service. Please try again shortly.",
      };
    }
  }

  const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT?.trim();
  if (formspreeEndpoint) {
    try {
      const res = await fetch(formspreeEndpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          _subject: input.subject,
          ...input.payload,
        }),
      });
      if (!res.ok) {
        return {
          delivered: false,
          configured: true,
          provider: "formspree",
          error: "Form forwarding service returned an error. Please try again or email us directly.",
        };
      }
      return { delivered: true, configured: true, provider: "formspree" };
    } catch {
      return {
        delivered: false,
        configured: true,
        provider: "formspree",
        error: "Unable to reach the form forwarding service. Please try again shortly.",
      };
    }
  }

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject: input.subject,
          ...input.payload,
        }),
      });
      if (!res.ok) {
        return {
          delivered: false,
          configured: true,
          provider: "webhook",
          error: "Delivery webhook returned an error. Please try again or email us directly.",
        };
      }
      return { delivered: true, configured: true, provider: "webhook" };
    } catch {
      return {
        delivered: false,
        configured: true,
        provider: "webhook",
        error: "Unable to reach the delivery webhook. Please try again shortly.",
      };
    }
  }

  return {
    delivered: false,
    configured: false,
    error: `Automated email delivery is not configured on this deployment yet. Please send your message directly to ${toEmail} or via WhatsApp.`,
  };
}
