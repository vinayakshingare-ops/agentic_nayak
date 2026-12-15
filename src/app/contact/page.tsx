import type { Metadata } from "next";
import { Calendar, Mail, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { getContactConfig, getPublicServices, getSiteMeta } from "@/lib/data-loader";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a free call or send an enquiry to Vinayak Shingare at Nayak Catalog.",
};

interface ContactPageProps {
  searchParams?: { service?: string };
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const [contactConfig, services, siteMeta] = await Promise.all([
    getContactConfig(),
    getPublicServices(),
    getSiteMeta(),
  ]);
  return (
    <div className="px-4 py-12 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            Contact
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-navy sm:text-5xl">
            Book a free call or send a message
          </h1>
          <p className="mt-4 text-base leading-relaxed text-navy-600 sm:text-lg">
            Tell me what takes too much manual time in your business. I reply
            personally within one business day.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm
              defaultService={searchParams?.service}
              services={services}
            />
          </div>

          <aside className="space-y-5 lg:col-span-5">
            <div className="rounded-3xl border border-slate-200 bg-surface-subtle p-6 sm:p-8">
              <h2 className="text-xl font-bold text-navy">Direct contact</h2>
              <p className="mt-2 text-sm leading-relaxed text-navy-600">
                Prefer to reach out directly? Use any of the options below.
              </p>

              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-white p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-navy-600">
                      WhatsApp
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-navy">
                      {contactConfig.whatsapp}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-white p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-navy-600">
                      Email
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-navy">
                      {contactConfig.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-white p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                    <Calendar className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-navy-600">
                      Call booking link
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-navy">
                      {contactConfig.bookingUrl}
                    </p>
                  </div>
                </div>
              </div>

              <p className="mt-6 text-xs text-navy-600">
                {siteMeta.brand} • {siteMeta.owner} • {siteMeta.location}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
