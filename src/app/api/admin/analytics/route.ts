import { NextResponse } from "next/server";
import { getVerifiedAdmin } from "@/lib/supabase/server";

export async function GET() {
  const admin = await getVerifiedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data, error } = await admin.supabase
    .from("analytics_events")
    .select("event_name");

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const counts: Record<string, number> = {
    book_call_click: 0,
    view_services_click: 0,
    enquiry_submit: 0,
    whatsapp_click: 0,
  };

  for (const row of data || []) {
    if (row.event_name in counts) {
      counts[row.event_name] += 1;
    }
  }

  return NextResponse.json({ counts });
}
