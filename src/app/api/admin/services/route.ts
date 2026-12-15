import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { z } from "zod";
import { SERVICES } from "@/data/site-content";
import { getVerifiedAdmin } from "@/lib/supabase/server";

const serviceSchema = z.object({
  id: z.string().uuid().optional(),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .regex(/^[a-z0-9-]+$/),
  title: z.string().trim().min(2).max(120),
  shortSummary: z.string().trim().min(5).max(500),
  whoItIsFor: z.string().trim().min(5).max(600),
  problemText: z.string().trim().min(5).max(1000),
  whatYouGet: z.array(z.string().trim().min(2)).default([]),
  exampleUseCases: z.array(z.string().trim().min(2)).default([]),
  whatINeed: z.array(z.string().trim().min(2)).default([]),
  timeline: z.string().trim().max(120).nullable().optional(),
  startingPrice: z.string().trim().max(120).nullable().optional(),
  isPublished: z.boolean().default(true),
  sortOrder: z.number().int().default(0),
});

function refreshServicesCache(slug?: string) {
  revalidateTag("services");
  revalidatePath("/");
  revalidatePath("/services");
  if (slug) revalidatePath(`/services/${slug}`);
}

export async function GET() {
  const admin = await getVerifiedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data, error } = await admin.supabase
    .from("services")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ services: data });
}

export async function POST(request: Request) {
  const admin = await getVerifiedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();

  // One-click seed of the default 5 services if DB table is empty
  if (body?.seedDefaults === true) {
    const rows = SERVICES.map((s, idx) => ({
      slug: s.slug,
      title: s.title,
      short_summary: s.shortSummary,
      who_it_is_for: s.whoItIsFor,
      problem_text: s.problemText,
      what_you_get: s.whatYouGet,
      example_use_cases: s.exampleUseCases,
      what_i_need: s.whatINeed,
      timeline: s.timeline,
      starting_price: s.startingPrice,
      is_published: true,
      sort_order: idx,
    }));

    const { error } = await admin.supabase
      .from("services")
      .upsert(rows, { onConflict: "slug" });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    refreshServicesCache();
    return NextResponse.json({ ok: true });
  }

  const parsed = serviceSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid service data." },
      { status: 400 }
    );
  }

  const v = parsed.data;
  const { data, error } = await admin.supabase
    .from("services")
    .upsert(
      {
        ...(v.id ? { id: v.id } : {}),
        slug: v.slug,
        title: v.title,
        short_summary: v.shortSummary,
        who_it_is_for: v.whoItIsFor,
        problem_text: v.problemText,
        what_you_get: v.whatYouGet,
        example_use_cases: v.exampleUseCases,
        what_i_need: v.whatINeed,
        timeline: v.timeline || null,
        starting_price: v.startingPrice || null,
        is_published: v.isPublished,
        sort_order: v.sortOrder,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "slug" }
    )
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  refreshServicesCache(v.slug);
  return NextResponse.json({ service: data });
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

  const { error } = await admin.supabase
    .from("services")
    .delete()
    .eq("id", id.data);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  refreshServicesCache();
  return NextResponse.json({ ok: true });
}
