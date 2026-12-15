import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { z } from "zod";
import { INITIAL_FAQS } from "@/data/site-content";
import { getVerifiedAdmin } from "@/lib/supabase/server";

const faqSchema = z.object({
  id: z.string().uuid().optional(),
  question: z.string().trim().min(5).max(300),
  answer: z.string().trim().min(5).max(2000),
  sortOrder: z.number().int().default(0),
  isPublished: z.boolean().default(true),
});

const contactSettingsSchema = z.object({
  whatsapp: z.string().trim().min(1).max(200),
  email: z.string().trim().min(1).max(200),
  bookingUrl: z.string().trim().min(1).max(400),
});

export async function GET() {
  const admin = await getVerifiedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [faqsRes, contactRes] = await Promise.all([
    admin.supabase
      .from("faqs")
      .select("*")
      .order("sort_order", { ascending: true }),
    admin.supabase
      .from("site_settings")
      .select("value")
      .eq("key", "contact_info")
      .maybeSingle(),
  ]);

  return NextResponse.json({
    faqs: faqsRes.data || [],
    contact: contactRes.data?.value || null,
  });
}

export async function POST(request: Request) {
  const admin = await getVerifiedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();

  if (body?.type === "seed_faqs") {
    const rows = INITIAL_FAQS.map((f, idx) => ({
      question: f.question,
      answer: f.answer,
      sort_order: idx,
      is_published: true,
    }));
    const { error } = await admin.supabase.from("faqs").insert(rows);
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    revalidateTag("faqs");
    revalidatePath("/");
    revalidatePath("/faq");
    return NextResponse.json({ ok: true });
  }

  if (body?.type === "contact") {
    const parsed = contactSettingsSchema.safeParse(body.contact);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please fill all contact fields." },
        { status: 400 }
      );
    }
    const { error } = await admin.supabase.from("site_settings").upsert({
      key: "contact_info",
      value: parsed.data,
      updated_at: new Date().toISOString(),
    });
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    revalidateTag("settings");
    revalidatePath("/contact");
    return NextResponse.json({ ok: true });
  }

  if (body?.type === "faq") {
    const parsed = faqSchema.safeParse(body.faq);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid FAQ." },
        { status: 400 }
      );
    }
    const f = parsed.data;
    const { data, error } = await admin.supabase
      .from("faqs")
      .upsert({
        ...(f.id ? { id: f.id } : {}),
        question: f.question,
        answer: f.answer,
        sort_order: f.sortOrder,
        is_published: f.isPublished,
        updated_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    revalidateTag("faqs");
    revalidatePath("/");
    revalidatePath("/faq");
    return NextResponse.json({ faq: data });
  }

  return NextResponse.json({ error: "Unknown action." }, { status: 400 });
}

export async function DELETE(request: Request) {
  const admin = await getVerifiedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const id = z.string().uuid().safeParse(searchParams.get("id"));
  if (!id.success) {
    return NextResponse.json({ error: "Valid id required." }, { status: 400 });
  }

  const { error } = await admin.supabase.from("faqs").delete().eq("id", id.data);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  revalidateTag("faqs");
  revalidatePath("/");
  revalidatePath("/faq");
  return NextResponse.json({ ok: true });
}
