import type { Metadata } from "next";
import { ServicesCatalogClient } from "@/components/ServicesCatalogClient";
import { getPublicServices } from "@/lib/data-loader";

export const metadata: Metadata = {
  title: "Services",
  description:
    "AI agents, customer support chatbots, business workflow automation, computer vision solutions, and custom web/mobile apps.",
};

export default async function ServicesPage({
  searchParams,
}: {
  searchParams?: { q?: string };
}) {
  const services = await getPublicServices();

  return (
    <div className="px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-6xl">
        {/* Atmospheric Banner Header */}
        <div className="relative overflow-hidden rounded-[2rem] border border-emerald-900/15 bg-gradient-to-br from-forest via-navy to-navy-800 px-6 py-12 text-white shadow-card sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="bg-grid-banner pointer-events-none absolute inset-0 opacity-60"
          />
          <div
            aria-hidden="true"
            className="animate-float-slow pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-pink-400/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="animate-float-delayed pointer-events-none absolute -bottom-20 left-10 h-56 w-56 rounded-full bg-emerald-400/20 blur-3xl"
          />
          <div className="relative z-10 max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-pink-300/30 bg-pink-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-pink-200">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-pink-300" />
              Services
            </p>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Focused systems built to save your business time
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
              Choose a service below to see who it is for, what you get, and what
              I need from you to start.
            </p>
          </div>
        </div>

        <ServicesCatalogClient
          services={services}
          initialQuery={searchParams?.q || ""}
        />
      </div>
    </div>
  );
}
