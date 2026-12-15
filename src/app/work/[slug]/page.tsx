import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ExternalLink, FileDown } from "lucide-react";
import { getPublicServices, getPublishedWork } from "@/lib/data-loader";
import { getVerifiedAdmin } from "@/lib/supabase/server";
import type { WorkItem } from "@/types/catalog";

interface WorkDetailPageProps {
  params: { slug: string };
  searchParams?: { preview?: string };
}

export async function generateMetadata({
  params,
}: WorkDetailPageProps): Promise<Metadata> {
  const items = await getPublishedWork();
  const item = items.find((w) => w.slug === params.slug);
  if (!item) return { title: "Work preview" };
  return {
    title: item.title,
    description: item.result,
  };
}

export default async function WorkDetailPage({
  params,
  searchParams,
}: WorkDetailPageProps) {
  const [publishedItems, services] = await Promise.all([
    getPublishedWork(),
    getPublicServices(),
  ]);

  let item: WorkItem | undefined = publishedItems.find(
    (w) => w.slug === params.slug
  );
  let isDraftPreview = false;

  // Allow draft preview only for an authenticated 2FA admin
  if (!item && searchParams?.preview === "1") {
    const admin = await getVerifiedAdmin();
    if (admin) {
      const { data } = await admin.supabase
        .from("work_items")
        .select("*")
        .eq("slug", params.slug)
        .maybeSingle();

      if (data) {
        item = {
          id: data.id,
          slug: data.slug,
          title: data.title,
          serviceSlug: data.service_slug || "",
          industry: data.industry,
          workType: data.work_type,
          problem: data.problem,
          solution: data.solution,
          result: data.result,
          images: Array.isArray(data.images) ? data.images : [],
          videoUrl: data.video_url || null,
          pdfUrl: data.pdf_url || null,
          liveUrl: data.live_url || null,
          status: data.status,
          isFeatured: Boolean(data.is_featured),
        };
        isDraftPreview = data.status === "draft";
      }
    }
  }

  if (!item) {
    notFound();
  }

  const serviceTitle =
    services.find((s) => s.slug === item!.serviceSlug)?.title || "Custom build";

  return (
    <div className="px-4 py-12 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-4xl">
        {isDraftPreview && (
          <div className="mb-6 rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-900">
            Draft preview — only visible to you while signed in as Admin.
          </div>
        )}

        <Link
          href={isDraftPreview ? "/admin" : "/work"}
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-navy-600 hover:text-accent"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{isDraftPreview ? "Back to Admin" : "All work"}</span>
        </Link>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-accent-soft px-3.5 py-1 text-xs font-semibold text-accent">
            {item.workType}
          </span>
          <span className="rounded-full bg-slate-100 px-3.5 py-1 text-xs font-medium text-navy-700">
            {serviceTitle}
          </span>
          <span className="rounded-full bg-slate-100 px-3.5 py-1 text-xs font-medium text-navy-700">
            {item.industry}
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-navy sm:text-5xl">
          {item.title}
        </h1>

        {/* Action links */}
        {(item.liveUrl || item.pdfUrl) && (
          <div className="mt-6 flex flex-wrap gap-3">
            {item.liveUrl && (
              <a
                href={item.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forest-light"
              >
                <span>Open live link</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {item.pdfUrl && (
              <a
                href={item.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-slate-50"
              >
                <FileDown className="h-4 w-4" aria-hidden="true" />
                <span>View PDF summary</span>
              </a>
            )}
          </div>
        )}

        {/* Problem -> Solution -> Result */}
        <div className="mt-10 grid gap-5">
          <section className="rounded-3xl border border-slate-200 bg-surface-subtle p-6 sm:p-8">
            <h2 className="text-xs font-bold uppercase tracking-wider text-navy-600">
              The problem
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-navy">
              {item.problem}
            </p>
          </section>

          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
            <h2 className="text-xs font-bold uppercase tracking-wider text-accent">
              What I built
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-navy">
              {item.solution}
            </p>
          </section>

          <section className="rounded-3xl border border-emerald-200 bg-accent-soft/60 p-6 sm:p-8">
            <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-800">
              Result
            </h2>
            <p className="mt-2.5 text-base font-medium leading-relaxed text-navy">
              {item.result}
            </p>
          </section>
        </div>

        {/* Video */}
        {item.videoUrl && (
          <div className="mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-black">
            <video
              src={item.videoUrl}
              controls
              playsInline
              className="w-full"
            />
          </div>
        )}

        {/* Images */}
        {item.images.length > 0 && (
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {item.images.map((img) => (
              <div
                key={img.url}
                className="overflow-hidden rounded-3xl border border-slate-200 bg-surface-subtle"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.url}
                  alt={img.alt || item!.title}
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        )}

        {/* CTA */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-3xl bg-gradient-to-r from-forest to-navy p-7 text-white sm:flex-row sm:items-center sm:p-9">
          <div>
            <h2 className="text-2xl font-bold">Need something similar?</h2>
            <p className="mt-1 text-sm text-slate-300">
              Book a free call to discuss how this could work for your business.
            </p>
          </div>
          <Link
            href={`/contact?service=${item.serviceSlug}`}
            className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            <span>Book a free call</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
