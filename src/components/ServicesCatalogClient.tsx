"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Eye,
  Globe,
  MessageSquare,
  Search,
  Workflow,
} from "lucide-react";
import type { ServiceItem } from "@/types/catalog";

const SERVICE_TONES = {
  "ai-agents": "bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200/80",
  "ai-chatbots-customer-support":
    "bg-pink-100 text-pink-700 ring-1 ring-pink-200/80",
  "business-workflow-automation":
    "bg-amber-100 text-amber-700 ring-1 ring-amber-200/80",
  "computer-vision-solutions":
    "bg-rose-100 text-rose-700 ring-1 ring-rose-200/80",
  "websites-web-mobile-apps":
    "bg-teal-100 text-teal-700 ring-1 ring-teal-200/80",
} as const;

const SERVICE_SURFACES = {
  "ai-agents":
    "border-emerald-200/80 bg-gradient-to-br from-emerald-50/70 via-[#FFFDF5] to-[#FFFDF5] hover:border-emerald-300",
  "ai-chatbots-customer-support":
    "border-pink-200/80 bg-gradient-to-br from-pink-50/80 via-[#FFFDF5] to-[#FFFDF5] hover:border-pink-300",
  "business-workflow-automation":
    "border-amber-200/80 bg-gradient-to-br from-amber-50/70 via-[#FFFDF5] to-[#FFFDF5] hover:border-amber-300",
  "computer-vision-solutions":
    "border-rose-200/80 bg-gradient-to-br from-rose-50/75 via-[#FFFDF5] to-[#FFFDF5] hover:border-rose-300",
  "websites-web-mobile-apps":
    "border-teal-200/80 bg-gradient-to-br from-teal-50/70 via-[#FFFDF5] to-[#FFFDF5] hover:border-teal-300",
} as const;

export function ServicesCatalogClient({
  services,
  initialQuery = "",
}: {
  services: ServiceItem[];
  initialQuery?: string;
}) {
  const [query, setQuery] = useState(initialQuery);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return services;
    return services.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.shortSummary.toLowerCase().includes(q) ||
        s.whoItIsFor.toLowerCase().includes(q)
    );
  }, [services, query]);

  return (
    <div>
      {/* Rounded-full pill search bar with round circle icon */}
      <div className="mt-8 flex max-w-xl items-center gap-3 rounded-full border border-pink-200/90 bg-[#FFFDF5] p-2 shadow-pill">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-pink-100 text-pink-700">
          <Search className="h-4 w-4" aria-hidden="true" />
        </span>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search services (e.g. AI agents, chatbots, automation)…"
          aria-label="Search services"
          className="min-h-[40px] w-full bg-transparent pr-4 text-sm text-navy placeholder:text-navy-600 focus:outline-none"
        />
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {filtered.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <Search className="mx-auto h-10 w-10 text-navy-300" aria-hidden="true" />
            <p className="mt-4 text-lg text-navy-600">
              No services match &quot;{query}&quot;
            </p>
            <p className="mt-1 text-sm text-navy-500">
              Try a broader search or <button onClick={() => setQuery("")} className="underline hover:text-accent">clear the filter</button>.
            </p>
          </div>
        ) : (
          filtered.map((service) => {
            const iconMap = {
              "ai-agents": Bot,
              "ai-chatbots-customer-support": MessageSquare,
              "business-workflow-automation": Workflow,
              "computer-vision-solutions": Eye,
              "websites-web-mobile-apps": Globe,
            } as const;
            const Icon = iconMap[service.slug as keyof typeof iconMap] ?? Bot;
            const iconTone =
              SERVICE_TONES[service.slug as keyof typeof SERVICE_TONES] ??
              "bg-pink-100 text-pink-700";
            const cardSurface =
              SERVICE_SURFACES[service.slug as keyof typeof SERVICE_SURFACES] ??
              "border-pink-200/80 bg-[#FFFDF5]";

            return (
              <div
                key={service.slug}
                className={`group flex flex-col justify-between rounded-3xl border p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover ${cardSurface}`}
              >
                <div>
                  <span
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105 ${iconTone}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h2 className="mt-5 text-2xl font-bold text-navy">
                    {service.title}
                  </h2>
                  <p className="mt-2.5 text-base leading-relaxed text-navy-600">
                    {service.shortSummary}
                  </p>
                  <p className="mt-4 rounded-2xl border border-pink-200/70 bg-pink-50/70 px-4 py-3 text-sm text-navy-700">
                    <span className="font-semibold text-navy">Best for: </span>
                    {service.whoItIsFor}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forest-light"
                  >
                    <span>Explore details</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/contact?service=${service.slug}`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-pink-200 bg-pink-50/70 px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-pink-100"
                  >
                    <span>Book a free call</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}