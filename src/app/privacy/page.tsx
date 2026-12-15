import type { Metadata } from "next";
import { SITE_META } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Nayak Catalog.",
};

export default function PrivacyPage() {
  return (
    <div className="px-4 py-12 sm:px-6 sm:py-20">
      <article className="mx-auto max-w-3xl space-y-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">
          Legal • Draft for approval
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="text-sm text-navy-600">
          Applies to {SITE_META.brand}, operated by {SITE_META.owner} (
          {SITE_META.location}).
        </p>

        <section className="space-y-3 rounded-3xl border border-slate-200 bg-surface-subtle p-6 sm:p-8">
          <h2 className="text-lg font-bold text-navy">
            1. Information you share
          </h2>
          <p className="text-base leading-relaxed text-navy-700">
            When you submit the contact form, I collect your name, email or
            WhatsApp contact, business type, selected service, optional budget
            range, and project message solely to respond to your enquiry and
            prepare a proposal.
          </p>
        </section>

        <section className="space-y-3 rounded-3xl border border-slate-200 bg-surface-subtle p-6 sm:p-8">
          <h2 className="text-lg font-bold text-navy">
            2. Analytics and cookies
          </h2>
          <p className="text-base leading-relaxed text-navy-700">
            This website does not use third-party advertising trackers. Basic
            privacy-friendly counts of button clicks and enquiry submissions are
            used only to understand which pages help visitors most.
          </p>
        </section>

        <section className="space-y-3 rounded-3xl border border-slate-200 bg-surface-subtle p-6 sm:p-8">
          <h2 className="text-lg font-bold text-navy">
            3. Data storage and deletion
          </h2>
          <p className="text-base leading-relaxed text-navy-700">
            Enquiry details are never sold or shared with third-party marketers.
            You may request a copy or deletion of your enquiry data at any time
            by contacting me via the Contact page.
          </p>
        </section>
      </article>
    </div>
  );
}
