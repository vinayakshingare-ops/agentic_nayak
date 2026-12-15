"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ServiceItem, WorkItem } from "@/types/catalog";
import { cn } from "@/lib/utils";

interface WorkCatalogClientProps {
  items: WorkItem[];
  services: ServiceItem[];
}

export function WorkCatalogClient({ items, services }: WorkCatalogClientProps) {
  const [selectedService, setSelectedService] = useState<string>("all");
  const [selectedIndustry, setSelectedIndustry] = useState<string>("all");

  const industries = useMemo(() => {
    const set = new Set(items.map((i) => i.industry).filter(Boolean));
    return Array.from(set).sort();
  }, [items]);

  const serviceTitleMap = useMemo(() => {
    const map = new Map<string, string>();
    services.forEach((s) => map.set(s.slug, s.title));
    return map;
  }, [services]);

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const matchService =
        selectedService === "all" || item.serviceSlug === selectedService;
      const matchIndustry =
        selectedIndustry === "all" || item.industry === selectedIndustry;
      return matchService && matchIndustry;
    });
  }, [items, selectedService, selectedIndustry]);

  return (
    <div>
      {/* Filters */}
      <div className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-surface-subtle p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-navy-600">
            Service:
          </span>
          <button
            type="button"
            onClick={() => setSelectedService("all")}
            className={cn(
              "min-h-[38px] rounded-full px-3.5 text-xs font-semibold transition-colors",
              selectedService === "all"
                ? "bg-forest text-white"
                : "border border-slate-200 bg-white text-navy-700 hover:bg-slate-50"
            )}
          >
            All
          </button>
          {services.map((s) => (
            <button
              key={s.slug}
              type="button"
              onClick={() => setSelectedService(s.slug)}
              className={cn(
                "min-h-[38px] rounded-full px-3.5 text-xs font-semibold transition-colors",
                selectedService === s.slug
                  ? "bg-forest text-white"
                  : "border border-slate-200 bg-white text-navy-700 hover:bg-slate-50"
              )}
            >
              {s.title}
            </button>
          ))}
        </div>

        {industries.length > 0 && (
          <div className="flex items-center gap-2">
            <label
              htmlFor="industry-filter"
              className="text-xs font-semibold uppercase tracking-wider text-navy-600"
            >
              Industry:
            </label>
            <select
              id="industry-filter"
              value={selectedIndustry}
              onChange={(e) => setSelectedIndustry(e.target.value)}
              className="min-h-[40px] rounded-full border border-slate-200 bg-white px-4 text-xs font-semibold text-navy focus:border-accent focus:outline-none"
            >
              <option value="all">All industries</option>
              {industries.map((ind) => (
                <option key={ind} value={ind}>
                  {ind}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-base font-medium text-navy-600">
            No items match this filter combination.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => {
            const thumb = item.images[0]?.url;
            return (
              <Link
                key={item.id}
                href={`/work/${item.slug}`}
                className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-card-hover"
              >
                <div>
                  {thumb && (
                    <div className="aspect-[16/10] w-full overflow-hidden bg-surface-muted">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={thumb}
                        alt={item.images[0]?.alt || item.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
                        {item.workType}
                      </span>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-navy-700">
                        {item.industry}
                      </span>
                    </div>
                    <h2 className="mt-4 text-xl font-bold text-navy group-hover:text-accent">
                      {item.title}
                    </h2>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-navy-600">
                      <span className="font-semibold text-navy">Result: </span>
                      {item.result}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-slate-100 px-6 py-4 text-xs font-semibold text-navy-600">
                  <span>
                    {serviceTitleMap.get(item.serviceSlug) || "Custom build"}
                  </span>
                  <span className="inline-flex items-center gap-1 text-accent">
                    View details
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
