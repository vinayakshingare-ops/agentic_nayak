import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FaqAccordion } from "@/components/FaqAccordion";
import { getPublicFaqs } from "@/lib/data-loader";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about working with Nayak Catalog, pricing, ownership, and timelines.",
};

export default async function FaqPage() {
  const faqs = await getPublicFaqs();
  return (
    <div className="px-4 py-12 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            FAQ
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-navy sm:text-5xl">
            Frequently asked questions
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-navy-600">
            Clear answers on how projects work, what you own, and what happens
            after launch.
          </p>
        </div>

        <div className="mt-10">
          <FaqAccordion items={faqs} />
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-3xl bg-gradient-to-r from-forest to-navy p-7 text-white shadow-card sm:flex-row sm:p-9">
          <div>
            <h2 className="text-xl font-bold">Still have a question?</h2>
            <p className="mt-1 text-sm text-slate-300">
              Send a quick message or book a free 20-minute call.
            </p>
          </div>
          <Link
            href="/contact"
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
