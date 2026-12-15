import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WorkCatalogClient } from "@/components/WorkCatalogClient";
import { getPublicServices, getPublishedWork } from "@/lib/data-loader";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Published client work, products, and demos built by Vinayak Shingare at Nayak Catalog.",
};

export default async function WorkPage() {
  const [items, services] = await Promise.all([
    getPublishedWork(),
    getPublicServices(),
  ]);

  // Hide the Work catalog completely until the first item is published.
  if (items.length === 0) {
    notFound();
  }

  return (
    <div className="px-4 py-12 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            Work catalog
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-navy sm:text-5xl">
            Real systems, products, and demos
          </h1>
          <p className="mt-4 text-base leading-relaxed text-navy-600 sm:text-lg">
            Filter by service or industry to see the problem, what was built,
            and the outcome.
          </p>
        </div>

        <div className="mt-10">
          <WorkCatalogClient items={items} services={services} />
        </div>
      </div>
    </div>
  );
}
