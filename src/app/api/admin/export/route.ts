import { NextResponse } from "next/server";
import { getVerifiedAdmin } from "@/lib/supabase/server";

export async function GET() {
  const admin = await getVerifiedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [services, workItems, faqs, testimonials, settings, leads, shares] =
    await Promise.all([
      admin.supabase.from("services").select("*").order("sort_order"),
      admin.supabase.from("work_items").select("*").order("sort_order"),
      admin.supabase.from("faqs").select("*").order("sort_order"),
      admin.supabase.from("testimonials").select("*").order("sort_order"),
      admin.supabase.from("site_settings").select("*"),
      admin.supabase.from("leads").select("*").order("created_at", { ascending: false }),
      admin.supabase.from("share_links").select("*").order("created_at", { ascending: false }),
    ]);

  const backup = {
    exportedAt: new Date().toISOString(),
    services: services.data || [],
    workItems: workItems.data || [],
    faqs: faqs.data || [],
    testimonials: testimonials.data || [],
    siteSettings: settings.data || [],
    leads: leads.data || [],
    shareLinks: shares.data || [],
  };

  const dateStr = new Date().toISOString().slice(0, 10);
  return new NextResponse(JSON.stringify(backup, null, 2), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Content-Disposition": `attachment; filename="nayak-catalog-backup-${dateStr}.json"`,
    },
  });
}
