import type { Metadata } from "next";
import { SITE_META } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Standard project terms for payments, revisions, ownership, and confidentiality at Nayak Catalog.",
};

export default function TermsPage() {
  return (
    <div className="px-4 py-12 sm:px-6 sm:py-20">
      <article className="mx-auto max-w-3xl space-y-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">
          Legal • Draft for approval
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
          Terms of Service
        </h1>
        <p className="text-sm text-navy-600">
          Draft working terms for {SITE_META.brand} ({SITE_META.owner},{" "}
          {SITE_META.location}). Final project terms are confirmed in writing
          before work begins.
        </p>

        <section className="space-y-3 rounded-3xl border border-slate-200 bg-surface-subtle p-6 sm:p-8">
          <h2 className="text-lg font-bold text-navy">1. Payments</h2>
          <p className="text-base leading-relaxed text-navy-700">
            Projects are billed on clear, agreed milestones—typically an upfront
            deposit to reserve build time, a mid-project milestone after a
            working demo, and the final balance upon delivery. Third-party
            hosting, API, or software subscription fees are billed directly to
            the client’s own accounts unless agreed otherwise in writing.
          </p>
        </section>

        <section className="space-y-3 rounded-3xl border border-slate-200 bg-surface-subtle p-6 sm:p-8">
          <h2 className="text-lg font-bold text-navy">2. Revisions</h2>
          <p className="text-base leading-relaxed text-navy-700">
            Each proposal includes defined review and revision rounds within the
            agreed scope. Requests that add new features or change the core
            workflow after approval are quoted separately as an add-on before
            any extra work starts.
          </p>
        </section>

        <section className="space-y-3 rounded-3xl border border-slate-200 bg-surface-subtle p-6 sm:p-8">
          <h2 className="text-lg font-bold text-navy">3. Ownership</h2>
          <p className="text-base leading-relaxed text-navy-700">
            Upon receipt of final payment, the client receives full ownership of
            the custom code, workflows, and documentation created specifically
            for the project. Reusable general utilities or open-source packages
            remain under their respective licenses.
          </p>
        </section>

        <section className="space-y-3 rounded-3xl border border-slate-200 bg-surface-subtle p-6 sm:p-8">
          <h2 className="text-lg font-bold text-navy">4. Confidentiality</h2>
          <p className="text-base leading-relaxed text-navy-700">
            All business processes, customer data, credentials, and documents
            shared during discovery or development are kept strictly
            confidential and used only to build and support your system. No
            client project is published in the public catalog without explicit
            permission.
          </p>
        </section>
      </article>
    </div>
  );
}
