import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, MapPin, ShieldCheck } from "lucide-react";
import { ABOUT_CONTENT, SITE_META } from "@/data/site-content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Vinayak Shingare, independent AI and software builder based in Pune, India.",
};

export default function AboutPage() {
  return (
    <div className="px-4 py-12 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-5xl">
        {/* Intro */}
        <div className="grid gap-10 md:grid-cols-12 md:items-center">
          <div className="md:col-span-5">
            <div className="flex aspect-[4/5] flex-col justify-between rounded-3xl border border-slate-200 bg-surface-subtle p-7 shadow-card">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-forest to-accent text-xl font-bold text-white shadow-sm">
                VS
              </div>
              <div>
                <p className="text-xl font-bold text-navy">{SITE_META.owner}</p>
                <p className="mt-1 text-sm font-medium text-navy-600">
                  Independent AI &amp; Software Builder
                </p>
                <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-navy-700">
                  <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  {SITE_META.location}
                </p>
              </div>
            </div>
          </div>

          <div className="md:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              About
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              Direct, accountable software and AI delivery
            </h1>
            <p className="mt-5 text-base leading-relaxed text-navy-700 sm:text-lg">
              {ABOUT_CONTENT.intro}
            </p>
            <p className="mt-4 text-base leading-relaxed text-navy-600">
              {ABOUT_CONTENT.secondary}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
              >
                <span>Book a free call</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/services"
                className="inline-flex min-h-[48px] items-center rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-navy transition-colors hover:bg-slate-50"
              >
                View services
              </Link>
            </div>
          </div>
        </div>

        {/* Core skills */}
        <section className="mt-16">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            Core capabilities
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
            What I build for businesses
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {ABOUT_CONTENT.coreSkills.map((skill) => (
              <div
                key={skill.title}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card"
              >
                <CheckCircle2
                  className="h-5 w-5 text-accent"
                  aria-hidden="true"
                />
                <h3 className="mt-3 text-lg font-bold text-navy">
                  {skill.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-600">
                  {skill.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Working principles */}
        <section className="mt-16 rounded-3xl border border-slate-200 bg-surface-subtle p-7 sm:p-10">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 text-accent" aria-hidden="true" />
            <h2 className="text-2xl font-bold text-navy">Working principles</h2>
          </div>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {ABOUT_CONTENT.principles.map((principle) => (
              <li
                key={principle}
                className="rounded-2xl border border-slate-200/80 bg-white px-5 py-4 text-sm font-medium leading-relaxed text-navy-700"
              >
                {principle}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
