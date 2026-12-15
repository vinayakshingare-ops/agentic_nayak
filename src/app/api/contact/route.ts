import { NextResponse } from "next/server";
import { z } from "zod";
import { sendEnquiryEmails } from "@/lib/email";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { verifyTurnstileToken } from "@/lib/turnstile";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  contactChannel: z
    .string()
    .trim()
    .min(5, "Please enter a valid email or WhatsApp number.")
    .max(160),
  businessType: z
    .string()
    .trim()
    .min(2, "Please enter your business type.")
    .max(120),
  serviceNeeded: z.string().trim().min(2).max(100),
  budgetRange: z.string().trim().max(80).optional(),
  message: z
    .string()
    .trim()
    .min(10, "Please share a short description of what you need.")
    .max(2000),
  turnstileToken: z.string().optional(),
});

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`contact:${ip}`, 5, 10 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        error: `Too many requests. Please wait ${limit.retryAfterSec} seconds and try again.`,
      },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message ?? "Invalid input.";
      return NextResponse.json({ error: firstIssue }, { status: 400 });
    }

    const data = parsed.data;
    const turnstile = await verifyTurnstileToken(data.turnstileToken, ip);
    if (!turnstile.ok) {
      return NextResponse.json({ error: turnstile.error }, { status: 400 });
    }

    const emailMatch = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      data.contactChannel.trim()
    );

    const supabase = createAdminSupabase();
    if (supabase) {
      await supabase.from("leads").insert({
        name: data.name,
        contact_channel: data.contactChannel,
        email: emailMatch ? data.contactChannel.trim() : null,
        business_type: data.businessType,
        service_needed: data.serviceNeeded,
        budget_range: data.budgetRange || null,
        message: data.message,
        status: "New",
      });

      await supabase.from("analytics_events").insert({
        event_name: "enquiry_submit",
        page_path: "/contact",
      });
    }

    const emailResult = await sendEnquiryEmails({
      name: data.name,
      contactChannel: data.contactChannel,
      businessType: data.businessType,
      serviceNeeded: data.serviceNeeded,
      budgetRange: data.budgetRange,
      message: data.message,
    });

    return NextResponse.json(
      { ok: true, emailsSent: emailResult.sent },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to process request." },
      { status: 400 }
    );
  }
}
