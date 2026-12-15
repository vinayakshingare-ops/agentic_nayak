import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ExternalLink, FileDown, Lock } from "lucide-react";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { SITE_META } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Selected Work",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

interface SharePageProps {
  params: { token: string };
}

export default async function PrivateSharePage({ params }: SharePageProps) {
  const supabase = createAdminSupabase();
  if (!supabase) {
    notFound();
  }

  const { data: share } = await supabase
    .from("share_links")
    .select("*")
    .eq("token", params.token)
    .maybeSingle();

  if (!share || share.is_revoked) {
    notFound();
  }

  if (share.expires_at && new Date(share.expires_at) < new Date()) {
    notFound();
  }

  const ids: string[] = Array.isArray(share.work_item_ids)
    ? share.work_item_ids
    : [];
  const { data: items } =
    ids.length > 0
      ? await supabase
          .from("work_items")
          .select("*")
          .in("id", ids)
          .order("sort_order", { ascending: true })
      : { data: [] };

  return (
    <div className="px-4 py-12 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-4xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-accent-soft px-3.5 py-1.5 text-xs font-semibold text-accent">
          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
          Private selection for {share.client_label}
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
          Selected work from {SITE_META.brand}
        </h1>
        <p className="mt-3 text-base text-navy-600">
          Prepared by {SITE_META.owner} ({SITE_META.location}).
        </p>

        <div className="mt-10 space-y-8">
          {(items || []).map((item) => (
            <article
              key={item.id}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-8"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
                  {item.work_type}
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-navy-700">
                  {item.industry}
                </span>
              </div>

              <h2 className="mt-4 text-2xl font-bold text-navy">
                {item.title}
              </h2>

              <div className="mt-5 grid gap-4">
                <div className="rounded-2xl bg-surface-subtle p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-navy-600">
                    Problem
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-navy">
                    {item.problem}
                  </p>
                </div>
                <div className="rounded-2xl bg-surface-subtle p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-accent">
                    Solution
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-navy">
                    {item.solution}
                  </p>
                </div>
                <div className="rounded-2xl border border-emerald-200 bg-accent-soft/50 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                    Result
                  </p>
                  <p className="mt-1 text-sm font-medium leading-relaxed text-navy">
                    {item.result}
                  </p>
                </div>
              </div>

              {Array.isArray(item.images) && item.images.length > 0 && (
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {item.images.map(
                    (img: { url: string; alt?: string }, i: number) => (
                      <div
                        key={`${img.url}-${i}`}
                        className="overflow-hidden rounded-2xl border border-slate-200"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={img.url}
                          alt={img.alt || item.title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )
                  )}
                </div>
              )}

              {(item.live_url || item.pdf_url) && (
                <div className="mt-5 flex flex-wrap gap-3">
                  {item.live_url && (
                    <a
                      href={item.live_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-forest px-5 text-sm font-semibold text-white"
                    >
                      <span>Open live link</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                  {item.pdf_url && (
                    <a
                      href={item.pdf_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-slate-200 bg-white px-5 text-sm font-semibold text-navy"
                    >
                      <FileDown className="h-4 w-4" aria-hidden="true" />
                      <span>View PDF</span>
                    </a>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-3xl bg-gradient-to-r from-forest to-navy p-7 text-white sm:flex-row sm:items-center sm:p-9">
          <div>
            <h2 className="text-xl font-bold">Want to discuss a build?</h2>
            <p className="mt-1 text-sm text-slate-300">
              Book a free 20-minute call or send a message directly.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-white"
          >
            <span>Book a free call</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
