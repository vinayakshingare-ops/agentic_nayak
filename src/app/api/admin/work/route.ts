import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getVerifiedAdmin } from "@/lib/supabase/server";

const workSchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string().trim().min(2).max(160),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(160)
    .regex(/^[a-z0-9-]+$/),
  serviceSlug: z.string().trim().min(1).max(120),
  industry: z.string().trim().min(2).max(120),
  workType: z.enum(["Client work", "Own product", "Demo"]),
  problem: z.string().trim().min(5).max(3000),
  solution: z.string().trim().min(5).max(3000),
  result: z.string().trim().min(5).max(1500),
  images: z
    .array(z.object({ url: z.string().url(), alt: z.string().max(200) }))
    .default([]),
  videoUrl: z.string().url().nullable().optional(),
  pdfUrl: z.string().url().nullable().optional(),
  liveUrl: z.string().url().nullable().optional(),
  status: z.enum(["draft", "published"]).default("draft"),
  isFeatured: z.boolean().default(false),
  sortOrder: z.number().int().default(0),
});

function refreshWorkCache(slug?: string) {
  revalidateTag("work");
  revalidatePath("/");
  revalidatePath("/work");
  if (slug) revalidatePath(`/work/${slug}`);
}

export async function GET() {
  const admin = await getVerifiedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data, error } = await admin.supabase
    .from("work_items")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ items: data });
}

export async function POST(request: Request) {
  const admin = await getVerifiedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const parsed = workSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid work item." },
      { status: 400 }
    );
  }

  const v = parsed.data;
  const { data, error } = await admin.supabase
    .from("work_items")
    .insert({
      title: v.title,
      slug: v.slug,
      service_slug: v.serviceSlug,
      industry: v.industry,
      work_type: v.workType,
      problem: v.problem,
      solution: v.solution,
      result: v.result,
      images: v.images,
      video_url: v.videoUrl || null,
      pdf_url: v.pdfUrl || null,
      live_url: v.liveUrl || null,
      status: v.status,
      is_featured: v.isFeatured,
      sort_order: v.sortOrder,
      published_at: v.status === "published" ? new Date().toISOString() : null,
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  refreshWorkCache(v.slug);
  return NextResponse.json({ item: data }, { status: 201 });
}

export async function PATCH(request: Request) {
  const admin = await getVerifiedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const id = z.string().uuid().safeParse(body?.id);
  if (!id.success) {
    return NextResponse.json({ error: "Valid item id required." }, { status: 400 });
  }

  const updatePayload: Record<string, unknown> = {
    updated_at: new Date().toISOString(),
  };

  if (typeof body.status === "string") {
    updatePayload.status = body.status;
    if (body.status === "published") {
      updatePayload.published_at = new Date().toISOString();
    }
  }
  if (typeof body.isFeatured === "boolean") {
    updatePayload.is_featured = body.isFeatured;
  }
  if (typeof body.sortOrder === "number") {
    updatePayload.sort_order = body.sortOrder;
  }
  if (typeof body.title === "string") {
    const parsed = workSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid update." },
        { status: 400 }
      );
    }
    const v = parsed.data;
    Object.assign(updatePayload, {
      title: v.title,
      slug: v.slug,
      service_slug: v.serviceSlug,
      industry: v.industry,
      work_type: v.workType,
      problem: v.problem,
      solution: v.solution,
      result: v.result,
      images: v.images,
      video_url: v.videoUrl || null,
      pdf_url: v.pdfUrl || null,
      live_url: v.liveUrl || null,
      status: v.status,
      is_featured: v.isFeatured,
      sort_order: v.sortOrder,
    });
  }

  const { data, error } = await admin.supabase
    .from("work_items")
    .update(updatePayload)
    .eq("id", id.data)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  refreshWorkCache(data?.slug);
  return NextResponse.json({ item: data });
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
    .from("work_items")
    .delete()
    .eq("id", id.data);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  refreshWorkCache();
  return NextResponse.json({ ok: true });
}
