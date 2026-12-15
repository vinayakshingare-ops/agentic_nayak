import fs from "fs";
import path from "path";
import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import {
  getLocalContactConfig,
  getLocalSiteMeta,
  writeLocalOverrides,
} from "@/lib/local-config";

const ENV_PATH = path.join(process.cwd(), ".env.local");

function isLocalhostOnly(request: Request): boolean {
  if (
    process.env.VERCEL ||
    process.env.NETLIFY ||
    process.env.RAILWAY_ENVIRONMENT ||
    process.env.RENDER
  ) {
    return false;
  }
  const host = (request.headers.get("host") || "").split(":")[0].toLowerCase();
  return host === "localhost" || host === "127.0.0.1";
}

function readEnvFile(): Record<string, string> {
  const map: Record<string, string> = {};
  if (!fs.existsSync(ENV_PATH)) return map;
  const lines = fs.readFileSync(ENV_PATH, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim();
    map[key] = val;
  }
  return map;
}

function writeEnvFile(map: Record<string, string>) {
  const orderedKeys = [
    "NEXT_PUBLIC_SUPABASE_URL",
    "NEXT_PUBLIC_SUPABASE_ANON_KEY",
    "SUPABASE_SERVICE_ROLE_KEY",
    "RESEND_API_KEY",
    "RESEND_FROM_EMAIL",
    "OWNER_NOTIFICATION_EMAIL",
    "NEXT_PUBLIC_TURNSTILE_SITE_KEY",
    "TURNSTILE_SECRET_KEY",
    "NEXT_PUBLIC_SITE_URL",
  ];
  const lines: string[] = [];
  for (const k of orderedKeys) {
    lines.push(`${k}=${map[k] ?? ""}`);
  }
  for (const [k, v] of Object.entries(map)) {
    if (!orderedKeys.includes(k)) {
      lines.push(`${k}=${v}`);
    }
  }
  fs.writeFileSync(ENV_PATH, lines.join("\n") + "\n", "utf8");
}

const payloadSchema = z.object({
  siteMeta: z.object({
    brand: z.string().trim().min(2).max(100),
    owner: z.string().trim().min(2).max(100),
    location: z.string().trim().min(2).max(100),
    heroHeadline: z.string().trim().min(5).max(200),
    heroSubtext: z.string().trim().min(10).max(400),
  }),
  contact: z.object({
    whatsapp: z.string().trim().min(1).max(200),
    email: z.string().trim().min(1).max(200),
    bookingUrl: z.string().trim().min(1).max(400),
  }),
  envUpdates: z.record(z.string(), z.string()).optional(),
});

export async function GET(request: Request) {
  if (!isLocalhostOnly(request)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const envMap = readEnvFile();
  return NextResponse.json({
    siteMeta: getLocalSiteMeta(),
    contact: getLocalContactConfig(),
    envPublic: {
      NEXT_PUBLIC_SUPABASE_URL:
        envMap.NEXT_PUBLIC_SUPABASE_URL ||
        process.env.NEXT_PUBLIC_SUPABASE_URL ||
        "",
      NEXT_PUBLIC_TURNSTILE_SITE_KEY:
        envMap.NEXT_PUBLIC_TURNSTILE_SITE_KEY ||
        process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ||
        "",
      NEXT_PUBLIC_SITE_URL:
        envMap.NEXT_PUBLIC_SITE_URL ||
        process.env.NEXT_PUBLIC_SITE_URL ||
        "http://localhost:3000",
      RESEND_FROM_EMAIL:
        envMap.RESEND_FROM_EMAIL || process.env.RESEND_FROM_EMAIL || "",
      OWNER_NOTIFICATION_EMAIL:
        envMap.OWNER_NOTIFICATION_EMAIL ||
        process.env.OWNER_NOTIFICATION_EMAIL ||
        "",
    },
    envSet: {
      NEXT_PUBLIC_SUPABASE_URL: Boolean(
        envMap.NEXT_PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL
      ),
      NEXT_PUBLIC_SUPABASE_ANON_KEY: Boolean(
        envMap.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
          process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
      ),
      SUPABASE_SERVICE_ROLE_KEY: Boolean(
        envMap.SUPABASE_SERVICE_ROLE_KEY ||
          process.env.SUPABASE_SERVICE_ROLE_KEY
      ),
      RESEND_API_KEY: Boolean(
        envMap.RESEND_API_KEY || process.env.RESEND_API_KEY
      ),
      TURNSTILE_SECRET_KEY: Boolean(
        envMap.TURNSTILE_SECRET_KEY || process.env.TURNSTILE_SECRET_KEY
      ),
    },
  });
}

export async function POST(request: Request) {
  if (!isLocalhostOnly(request)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const body = await request.json();
    const parsed = payloadSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid input." },
        { status: 400 }
      );
    }

    const { siteMeta, contact, envUpdates } = parsed.data;
    writeLocalOverrides({ siteMeta, contact });

    const envMap = readEnvFile();
    if (envUpdates) {
      for (const [k, v] of Object.entries(envUpdates)) {
        const clean = v.trim();
        if (clean) {
          envMap[k] = clean;
        }
      }
      writeEnvFile(envMap);
    }

    const supaUrl =
      envMap.NEXT_PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supaService =
      envMap.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;

    let syncedToSupabase = false;
    if (supaUrl && supaService) {
      const supabase = createClient(supaUrl, supaService, {
        auth: { autoRefreshToken: false, persistSession: false },
      });
      const { error: syncErr } = await supabase.from("site_settings").upsert([
        {
          key: "site_meta",
          value: siteMeta,
          updated_at: new Date().toISOString(),
        },
        {
          key: "contact_info",
          value: contact,
          updated_at: new Date().toISOString(),
        },
      ]);
      if (!syncErr) syncedToSupabase = true;
    }

    revalidateTag("settings");
    revalidatePath("/");
    revalidatePath("/contact");
    revalidatePath("/services");

    return NextResponse.json({
      ok: true,
      syncedToSupabase,
      envSaved: Boolean(envUpdates && Object.values(envUpdates).some((v) => v.trim())),
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to save local settings." },
      { status: 500 }
    );
  }
}
