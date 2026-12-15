import { Resend } from "resend";

interface LeadEmailPayload {
  name: string;
  contactChannel: string;
  businessType: string;
  serviceNeeded: string;
  budgetRange?: string;
  message: string;
}

function looksLikeEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

/**
 * Sends owner notification + visitor confirmation via Resend when configured.
 */
export async function sendEnquiryEmails(
  payload: LeadEmailPayload
): Promise<{ sent: boolean; reason?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail =
    process.env.RESEND_FROM_EMAIL || "Nayak Catalog <onboarding@resend.dev>";
  const ownerEmail = process.env.OWNER_NOTIFICATION_EMAIL;

  if (!apiKey || !ownerEmail) {
    return { sent: false, reason: "Resend not configured" };
  }

  const resend = new Resend(apiKey);

  try {
    await resend.emails.send({
      from: fromEmail,
      to: ownerEmail,
      subject: `New enquiry from ${payload.name} (${payload.serviceNeeded})`,
      text: [
        `Name: ${payload.name}`,
        `Contact: ${payload.contactChannel}`,
        `Business type: ${payload.businessType}`,
        `Service needed: ${payload.serviceNeeded}`,
        `Budget range: ${payload.budgetRange || "Not specified"}`,
        "",
        "Message:",
        payload.message,
      ].join("\n"),
    });

    if (looksLikeEmail(payload.contactChannel)) {
      await resend.emails.send({
        from: fromEmail,
        to: payload.contactChannel.trim(),
        subject: "We received your enquiry — Nayak Catalog",
        text: [
          `Hi ${payload.name},`,
          "",
          "Thank you for reaching out to Nayak Catalog.",
          `I have received your enquiry regarding ${payload.serviceNeeded} and will reply personally within one business day.`,
          "",
          "Best regards,",
          "Vinayak Shingare",
          "Nayak Catalog • Pune, India",
        ].join("\n"),
      });
    }

    return { sent: true };
  } catch (err) {
    return {
      sent: false,
      reason: err instanceof Error ? err.message : "Email send failed",
    };
  }
}
