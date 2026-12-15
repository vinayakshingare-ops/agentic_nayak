import { NextResponse } from "next/server";
import { z } from "zod";
import { getVerifiedAdmin } from "@/lib/supabase/server";

const updateLeadSchema = z.object({
  id: z.string().uuid(),
  status: z
    .enum(["New", "Replied", "Call booked", "Proposal sent", "Won", "Lost"])
    .optional(),
  notes: z.string().max(3000).optional(),
  followUpDate: z.string().nullable().optional(),
});

export async function GET() {
  const admin = await getVerifiedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data, error } = await admin.supabase
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ leads: data || [] });
}

export async function PATCH(request: Request) {
  const admin = await getVerifiedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const parsed = updateLeadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid lead update." },
      { status: 400 }
    );
  }

  const v = parsed.data;
  const patch: Record<string, unknown> = {
    updated_at: new Date().toISOString(),
  };
  if (v.status !== undefined) patch.status = v.status;
  if (v.notes !== undefined) patch.notes = v.notes;
  if (v.followUpDate !== undefined) patch.follow_up_date = v.followUpDate || null;

  const { data, error } = await admin.supabase
    .from("leads")
    .update(patch)
    .eq("id", v.id)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ lead: data });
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
    .from("leads")
    .delete()
    .eq("id", id.data);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
