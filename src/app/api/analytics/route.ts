import { NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { createAdminSupabase } from "@/lib/supabase/admin";

const analyticsSchema = z.object({
  eventName: z.enum([
    "book_call_click",
    "view_services_click",
    "whatsapp_click",
    "enquiry_submit",
  ]),
  pagePath: z.string().trim().min(1).max(200),
});

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`analytics:${ip}`, 30, 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json({ ok: false }, { status: 429 });
  }

  try {
    const body = await request.json();
    const parsed = analyticsSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }

    const supabase = createAdminSupabase();
    if (supabase) {
      await supabase.from("analytics_events").insert({
        event_name: parsed.data.eventName,
        page_path: parsed.data.pagePath,
      });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
