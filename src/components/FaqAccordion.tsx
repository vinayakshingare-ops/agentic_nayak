"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/types/catalog";
import { cn } from "@/lib/utils";

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-slate-200 rounded-3xl border border-slate-200 bg-white">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="px-5 sm:px-7">
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${item.id}`}
              className="flex min-h-[60px] w-full items-center justify-between gap-4 py-5 text-left"
            >
              <span className="text-base font-semibold text-navy sm:text-lg">
                {item.question}
              </span>
              <ChevronDown
                className={cn(
                  "h-5 w-5 shrink-0 text-navy-600 transition-transform duration-200",
                  isOpen && "rotate-180 text-accent"
                )}
                aria-hidden="true"
              />
            </button>
            <div
              id={`faq-panel-${item.id}`}
              hidden={!isOpen}
              className="pb-5 pr-8 text-base leading-relaxed text-navy-600"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
