import { randomBytes } from "crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getVerifiedAdmin } from "@/lib/supabase/server";

const createShareSchema = z.object({
  clientLabel: z.string().trim().min(2).max(120),
  workItemIds: z.array(z.string().uuid()).min(1),
  expiresAt: z.string().nullable().optional(),
});

export async function GET() {
  const admin = await getVerifiedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data, error } = await admin.supabase
    .from("share_links")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ shares: data || [] });
}

export async function POST(request: Request) {
  const admin = await getVerifiedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const parsed = createShareSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Select at least one work item and enter a client label." },
      { status: 400 }
    );
  }

  const token = randomBytes(16).toString("hex");
  const { data, error } = await admin.supabase
    .from("share_links")
    .insert({
      token,
      client_label: parsed.data.clientLabel,
      work_item_ids: parsed.data.workItemIds,
      expires_at: parsed.data.expiresAt || null,
      is_revoked: false,
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ share: data }, { status: 201 });
}

export async function PATCH(request: Request) {
  const admin = await getVerifiedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const id = z.string().uuid().safeParse(body?.id);
  if (!id.success || typeof body?.isRevoked !== "boolean") {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const { data, error } = await admin.supabase
    .from("share_links")
    .update({ is_revoked: body.isRevoked })
    .eq("id", id.data)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ share: data });
}
