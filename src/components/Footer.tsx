import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES, SITE_META } from "@/data/site-content";

interface FooterProps {
  hasPublishedWork?: boolean;
  brandName?: string;
  ownerName?: string;
  location?: string;
}

export function Footer({
  hasPublishedWork = false,
  brandName = SITE_META.brand,
  ownerName = SITE_META.owner,
  location = SITE_META.location,
}: FooterProps) {
  return (
    <footer className="px-4 pb-6 pt-12 sm:px-6">
      <div className="mx-auto max-w-6xl rounded-3xl border border-slate-200/80 bg-surface-subtle p-8 sm:p-12">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand summary */}
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2.5 text-navy">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-forest to-accent text-xs font-bold text-white">
                {brandName
                  .split(/\s+/)
                  .slice(0, 2)
                  .map((w) => w[0]?.toUpperCase() || "")
                  .join("") || "NC"}
              </span>
              <span className="text-lg font-bold tracking-tight">
                {brandName}
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-navy-600">
              AI agents, customer support assistants, workflow automation, and
              custom web apps built by {ownerName} in {location}.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
              >
                <span>Book a free call</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/services"
                className="inline-flex min-h-[44px] items-center rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-slate-50"
              >
                View services
              </Link>
            </div>
          </div>

          {/* Links */}
          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-7 lg:grid-cols-3">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-navy-600">
                Services
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {SERVICES.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="text-navy-700 transition-colors hover:text-accent"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-navy-600">
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link
                    href="/about"
                    className="text-navy-700 transition-colors hover:text-accent"
                  >
                    About
                  </Link>
                </li>
                {hasPublishedWork && (
                  <li>
                    <Link
                      href="/work"
                      className="text-navy-700 transition-colors hover:text-accent"
                    >
                      Work
                    </Link>
                  </li>
                )}
                <li>
                  <Link
                    href="/faq"
                    className="text-navy-700 transition-colors hover:text-accent"
                  >
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="text-navy-700 transition-colors hover:text-accent"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-navy-600">
                Legal
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link
                    href="/privacy"
                    className="text-navy-700 transition-colors hover:text-accent"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms"
                    className="text-navy-700 transition-colors hover:text-accent"
                  >
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-navy-600 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {brandName} — {ownerName}.
          </p>
          <p>{location}</p>
        </div>
      </div>
    </footer>
  );
}
