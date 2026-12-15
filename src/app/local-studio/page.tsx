import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { LocalStudioClient } from "@/components/LocalStudioClient";

export const metadata: Metadata = {
  title: "Local Studio",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default function LocalStudioPage() {
  if (
    process.env.VERCEL ||
    process.env.NETLIFY ||
    process.env.RAILWAY_ENVIRONMENT ||
    process.env.RENDER
  ) {
    notFound();
  }

  const host = (headers().get("host") || "").split(":")[0].toLowerCase();
  if (host !== "localhost" && host !== "127.0.0.1") {
    notFound();
  }

  return <LocalStudioClient />;
}
