import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, ClipboardList, Sparkles } from "lucide-react";
import { SERVICES } from "@/data/site-content";
import { getPublicServices } from "@/lib/data-loader";

interface ServiceDetailPageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const services = await getPublicServices();
  const service = services.find((s) => s.slug === params.slug);
  if (!service) return { title: "Service not found" };
  return {
    title: service.title,
    description: service.shortSummary,
  };
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const services = await getPublicServices();
  const service = services.find((s) => s.slug === params.slug);
  if (!service) {
    notFound();
  }

  const showPricingOrTimeline = Boolean(service.timeline || service.startingPrice);

  return (
    <div className="px-4 py-12 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-4xl">
        {/* Breadcrumb */}
        <Link
          href="/services"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-navy-600 transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>All services</span>
        </Link>

        {/* Header */}
        <div className="mt-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            Service details
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-navy sm:text-5xl">
            {service.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-navy-600">
            {service.shortSummary}
          </p>
        </div>

        {/* Who it is for & The problem */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-surface-subtle p-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-navy-600">
              Who it is for
            </h2>
            <p className="mt-3 text-base leading-relaxed text-navy">
              {service.whoItIsFor}
            </p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-surface-subtle p-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-navy-600">
              The problem
            </h2>
            <p className="mt-3 text-base leading-relaxed text-navy">
              {service.problemText}
            </p>
          </div>
        </div>

        {/* What you get */}
        <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
          <h2 className="text-2xl font-bold text-navy">What you get</h2>
          <ul className="mt-5 space-y-3.5">
            {service.whatYouGet.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <span className="text-base leading-relaxed text-navy-700">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Example use cases (explicitly labeled as examples) */}
        <section className="mt-8 rounded-3xl border border-slate-200 bg-surface-subtle p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-2xl font-bold text-navy">Example use cases</h2>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Examples of what we can build
            </span>
          </div>
          <ul className="mt-5 space-y-3">
            {service.exampleUseCases.map((example) => (
              <li
                key={example}
                className="rounded-2xl border border-slate-200/80 bg-white px-5 py-4 text-base text-navy-700"
              >
                {example}
              </li>
            ))}
          </ul>
        </section>

        {/* What I need from you */}
        <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <ClipboardList className="h-5 w-5 text-accent" aria-hidden="true" />
            <h2 className="text-2xl font-bold text-navy">
              What I need from you
            </h2>
          </div>
          <ul className="mt-5 space-y-3">
            {service.whatINeed.map((req) => (
              <li
                key={req}
                className="flex items-start gap-3 text-base text-navy-700"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Timeline & Starting Price (hidden until filled in Admin) */}
        {showPricingOrTimeline && (
          <section className="mt-8 grid gap-5 sm:grid-cols-2">
            {service.timeline && (
              <div className="rounded-3xl border border-slate-200 bg-surface-subtle p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-navy-600">
                  Typical timeline
                </p>
                <p className="mt-2 text-2xl font-bold text-navy">
                  {service.timeline}
                </p>
              </div>
            )}
            {service.startingPrice && (
              <div className="rounded-3xl border border-slate-200 bg-surface-subtle p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-navy-600">
                  Starting price
                </p>
                <p className="mt-2 text-2xl font-bold text-navy">
                  {service.startingPrice}
                </p>
              </div>
            )}
          </section>
        )}

        {/* Enquiry CTA */}
        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-3xl bg-gradient-to-r from-forest to-navy p-7 text-white shadow-card sm:flex-row sm:items-center sm:p-9">
          <div>
            <h2 className="text-2xl font-bold">
              Interested in {service.title.toLowerCase()}?
            </h2>
            <p className="mt-1.5 text-sm text-slate-300 sm:text-base">
              Book a free 20-minute call to discuss your workflow and get a
              written scope.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              href={`/contact?service=${service.slug}`}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
            >
              <span>Book a free call</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/services"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              View services
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
