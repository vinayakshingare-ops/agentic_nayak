import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Clock,
  Eye,
  FileText,
  Globe,
  Layers,
  MessageSquare,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { FaqAccordion } from "@/components/FaqAccordion";
import { TrackedLink } from "@/components/TrackedLink";
import { WorkflowPreview } from "@/components/WorkflowPreview";
import {
  HOW_IT_WORKS,
  PROBLEMS,
  WHY_WORK_WITH_ME,
} from "@/data/site-content";
import {
  getPublicFaqs,
  getPublicServices,
  getPublishedWork,
  getSiteMeta,
} from "@/lib/data-loader";
import { cn } from "@/lib/utils";

const PROBLEM_ICONS = {
  "slow-replies": Clock,
  "manual-entry": FileText,
  "scattered-leads": Layers,
  "repetitive-reports": Workflow,
} as const;

const TONE_STYLES = {
  blue: "bg-teal-100 text-teal-700 ring-1 ring-teal-200/70",
  amber: "bg-amber-100 text-amber-700 ring-1 ring-amber-200/70",
  rose: "bg-pink-100 text-pink-700 ring-1 ring-pink-200/70",
  emerald: "bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200/70",
} as const;

const PROBLEM_SURFACE = {
  blue: "border-teal-200/70 bg-gradient-to-br from-teal-50/60 via-[#FFFDF5] to-[#FFFDF5] hover:border-teal-300",
  amber:
    "border-amber-200/70 bg-gradient-to-br from-amber-50/70 via-[#FFFDF5] to-[#FFFDF5] hover:border-amber-300",
  rose: "border-pink-200/80 bg-gradient-to-br from-pink-50/80 via-[#FFFDF5] to-[#FFFDF5] hover:border-pink-300",
  emerald:
    "border-emerald-200/70 bg-gradient-to-br from-emerald-50/60 via-[#FFFDF5] to-[#FFFDF5] hover:border-emerald-300",
} as const;

const SERVICE_SURFACES = {
  "ai-agents":
    "border-emerald-200/70 bg-gradient-to-br from-emerald-50/60 via-[#FFFDF5] to-[#FFFDF5] hover:border-emerald-300",
  "ai-chatbots-customer-support":
    "border-pink-200/80 bg-gradient-to-br from-pink-50/80 via-[#FFFDF5] to-[#FFFDF5] hover:border-pink-300",
  "business-workflow-automation":
    "border-amber-200/70 bg-gradient-to-br from-amber-50/60 via-[#FFFDF5] to-[#FFFDF5] hover:border-amber-300",
  "computer-vision-solutions":
    "border-rose-200/70 bg-gradient-to-br from-rose-50/70 via-[#FFFDF5] to-[#FFFDF5] hover:border-rose-300",
  "websites-web-mobile-apps":
    "border-teal-200/70 bg-gradient-to-br from-teal-50/60 via-[#FFFDF5] to-[#FFFDF5] hover:border-teal-300",
} as const;

const SERVICE_TONES = {
  "ai-agents": "bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200/70",
  "ai-chatbots-customer-support": "bg-pink-100 text-pink-700 ring-1 ring-pink-200/70",
  "business-workflow-automation": "bg-amber-100 text-amber-700 ring-1 ring-amber-200/70",
  "computer-vision-solutions": "bg-rose-100 text-rose-700 ring-1 ring-rose-200/70",
  "websites-web-mobile-apps": "bg-teal-100 text-teal-700 ring-1 ring-teal-200/70",
} as const;

const SERVICE_ICONS = {
  "ai-agents": Bot,
  "ai-chatbots-customer-support": MessageSquare,
  "business-workflow-automation": Workflow,
  "computer-vision-solutions": Eye,
  "websites-web-mobile-apps": Globe,
} as const;

export default async function HomePage() {
  const [services, publishedWork, faqs, siteMeta] = await Promise.all([
    getPublicServices(),
    getPublishedWork(),
    getPublicFaqs(),
    getSiteMeta(),
  ]);
  const featuredWork = publishedWork.filter((item) => item.isFeatured).slice(
    0,
    3
  );

  return (
    <div className="animate-fade-in">
      {/* 1. HERO WITH FLOATING BACKGROUND BANNER */}
      <section className="relative overflow-hidden px-4 pb-16 pt-8 sm:px-6 sm:pb-24 sm:pt-12">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-emerald-900/15 bg-gradient-to-br from-forest via-navy to-navy-800 px-5 pb-12 pt-12 text-center text-white shadow-card sm:px-10 sm:pb-16 sm:pt-16">
          {/* Subtle grid & floating ambient orbs */}
          <div
            aria-hidden="true"
            className="bg-grid-banner pointer-events-none absolute inset-0 opacity-60"
          />
          <div
            aria-hidden="true"
            className="animate-float-slow pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-emerald-500/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="animate-float-delayed pointer-events-none absolute -bottom-24 -right-20 h-80 w-80 rounded-full bg-teal-400/20 blur-3xl"
          />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/15 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-200">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              {siteMeta.brand} • {siteMeta.location}
            </div>

            <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]">
              {siteMeta.heroHeadline}
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {siteMeta.heroSubtext}
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <TrackedLink
                href="/contact"
                eventName="book_call_click"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-accent px-7 py-3 text-base font-semibold text-white shadow-lg shadow-emerald-950/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-hover sm:w-auto"
              >
                <span>Book a free call</span>
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20">
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </TrackedLink>
              <TrackedLink
                href="/services"
                eventName="view_services_click"
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full border border-white/20 bg-white/10 px-7 py-3 text-base font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/15 sm:w-auto"
              >
                View services
              </TrackedLink>
            </div>
          </div>
        </div>

        <div className="relative z-20 -mt-8 px-1 sm:-mt-10 sm:px-4">
          <WorkflowPreview />
        </div>
      </section>

      {/* 2. PROBLEMS I SOLVE */}
      <section className="border-y border-slate-200/80 bg-surface-subtle px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Problems I solve
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              Less manual busywork.{" "}
              <span className="text-navy-600 font-semibold">
                More time for actual growth.
              </span>
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {PROBLEMS.map((problem) => {
              const Icon =
                PROBLEM_ICONS[problem.id as keyof typeof PROBLEM_ICONS];
              const tone = TONE_STYLES[problem.tone];
              const cardSurface = PROBLEM_SURFACE[problem.tone];
              return (
                <div
                  key={problem.id}
                  className={cn(
                    "group rounded-3xl border p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover sm:p-8",
                    cardSurface
                  )}
                >
                  <span
                    className={cn(
                      "inline-flex h-11 w-11 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105",
                      tone
                    )}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-xl font-bold text-navy">
                    {problem.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-navy-600">
                    {problem.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Rich deep-forest anchor banner */}
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl bg-gradient-to-r from-forest to-navy px-6 py-5 text-white shadow-card sm:flex-row sm:items-center sm:px-8">
            <p className="text-sm font-medium sm:text-base">
              One independent builder focused on faster replies, cleaner data,
              and systems your team actually uses.
            </p>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-500/15 px-4 py-2 text-sm font-semibold text-emerald-300 ring-1 ring-emerald-400/30 transition-colors hover:bg-emerald-500/25 hover:text-white"
            >
              <span>Book a free call</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. SERVICES */}
      <section className="px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                Services
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                Practical systems built for your business
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover"
            >
              <span>View all services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon =
                SERVICE_ICONS[service.slug as keyof typeof SERVICE_ICONS] ??
                Bot;
              const iconTone =
                SERVICE_TONES[service.slug as keyof typeof SERVICE_TONES] ??
                "bg-accent-soft text-accent";
              const cardSurface =
                SERVICE_SURFACES[
                  service.slug as keyof typeof SERVICE_SURFACES
                ] ?? "border-slate-200 bg-white";
              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className={cn(
                    "group flex flex-col justify-between rounded-3xl border p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover sm:p-7",
                    cardSurface
                  )}
                >
                  <div>
                    <span
                      className={cn(
                        "inline-flex h-11 w-11 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105",
                        iconTone
                      )}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 text-xl font-bold text-navy group-hover:text-accent">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-base leading-relaxed text-navy-600">
                      {service.shortSummary}
                    </p>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-navy group-hover:text-accent">
                    <span>See what you get</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS */}
      <section className="border-y border-slate-200/80 bg-surface-subtle px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              How it works
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              Simple process from first call to launch
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS.map((item, idx) => (
              <div
                key={item.step}
                className={cn(
                  "rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-card",
                  idx % 2 === 1
                    ? "border-pink-200/80 bg-pink-50/75"
                    : "border-amber-200/80 bg-[#FFFDF5]"
                )}
              >
                <span
                  className={cn(
                    "inline-flex rounded-full px-3 py-1 text-xs font-bold",
                    idx % 2 === 1
                      ? "bg-pink-100 text-pink-700"
                      : "bg-accent-soft text-accent"
                  )}
                >
                  Step {item.step}
                </span>
                <h3 className="mt-4 text-lg font-bold text-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FEATURED WORK (Hidden until at least 1 featured item is published) */}
      {featuredWork.length > 0 && (
        <section className="px-4 py-16 sm:px-6 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                  Featured work
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                  Recent builds and systems
                </h2>
              </div>
              <Link
                href="/work"
                className="text-sm font-semibold text-accent hover:text-accent-hover"
              >
                View all work →
              </Link>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {featuredWork.map((item) => (
                <Link
                  key={item.id}
                  href={`/work/${item.slug}`}
                  className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card transition-all hover:-translate-y-0.5"
                >
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-navy-700">
                    {item.workType}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-navy-600">{item.result}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. WHY WORK WITH ME */}
      <section className="px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                Why work with me
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                Built by one accountable engineer, not passed down a chain
              </h2>
              <p className="mt-4 text-base leading-relaxed text-navy-600">
                You get direct communication, honest advice on what is worth
                automating, and working software delivered step by step.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {WHY_WORK_WITH_ME.map((point, idx) => (
                <div
                  key={point.title}
                  className={cn(
                    "rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-0.5",
                    idx % 2 === 1
                      ? "border-pink-200/80 bg-pink-50/70"
                      : "border-amber-200/80 bg-[#FFFDF5]"
                  )}
                >
                  <ShieldCheck
                    className="h-5 w-5 text-accent"
                    aria-hidden="true"
                  />
                  <h3 className="mt-3 text-base font-bold text-navy">
                    {point.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-navy-600">
                    {point.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ */}
      <section
        id="faq"
        className="border-t border-slate-200/80 bg-surface-subtle px-4 py-16 sm:px-6 sm:py-24"
      >
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              FAQ
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              Common questions
            </h2>
          </div>

          <div className="mt-10">
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>

      {/* 8. FINAL CALL TO ACTION */}
      <section className="px-4 pt-16 sm:px-6 sm:pt-20">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-br from-forest via-navy to-navy-800 px-6 py-12 text-center text-white shadow-card sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-emerald-500/15 blur-3xl"
          />
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/15 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-200">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            Free 20-minute discovery call
          </div>
          <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to take repetitive work off your team’s plate?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-slate-300">
            Tell me what slows your team down today. We will map out a simple,
            practical fix you can review before committing.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-accent px-7 py-3 text-base font-semibold text-white transition-colors hover:bg-accent-hover sm:w-auto"
            >
              <span>Book a free call</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/services"
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full border border-white/20 bg-white/5 px-7 py-3 text-base font-semibold text-white transition-colors hover:bg-white/10 sm:w-auto"
            >
              View services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
