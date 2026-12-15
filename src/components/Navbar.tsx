"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

interface NavbarProps {
  hasPublishedWork?: boolean;
  brandName?: string;
}

export function Navbar({
  hasPublishedWork = false,
  brandName = "Nayak Catalog",
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const pathname = usePathname();
  const router = useRouter();

  const navLinks = [
    { href: "/services", label: "Services" },
    ...(hasPublishedWork ? [{ href: "/work", label: "Work" }] : []),
    { href: "/about", label: "About" },
    { href: "/faq", label: "FAQ" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-3 z-50 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between rounded-full border border-amber-200/80 bg-[#FFFDF5]/95 px-4 py-2.5 shadow-pill backdrop-blur-md sm:px-5">
          {/* Brand */}
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-full py-1 pr-2 text-navy transition-opacity hover:opacity-85"
            onClick={() => setMobileOpen(false)}
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-forest to-accent text-xs font-bold text-white shadow-sm">
              {brandName
                .split(/\s+/)
                .slice(0, 2)
                .map((w) => w[0]?.toUpperCase() || "")
                .join("") || "NC"}
            </span>
            <span className="text-base font-bold tracking-tight">
              {brandName}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-slate-100 text-navy"
                      : "text-navy-600 hover:bg-slate-50 hover:text-navy"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA + Round Search + Mobile Toggle */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Search services"
              aria-expanded={searchOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-pink-200/90 bg-pink-50 text-pink-700 transition-colors hover:bg-pink-100"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </button>

            <Link
              href="/contact"
              className="hidden items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover sm:inline-flex"
            >
              <span>Book a free call</span>
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20">
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-navy transition-colors hover:bg-slate-50 md:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Round Pill Search Bar */}
        {searchOpen && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSearchOpen(false);
              router.push(
                query.trim()
                  ? `/services?q=${encodeURIComponent(query.trim())}`
                  : "/services"
              );
            }}
            className="mx-auto mt-2 flex max-w-xl items-center gap-2 rounded-full border border-pink-200 bg-[#FFFDF5] p-1.5 pl-4 shadow-pill"
          >
            <Search className="h-4 w-4 shrink-0 text-pink-600" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search AI agents, chatbots, automation…"
              autoFocus
              className="min-h-[40px] w-full bg-transparent text-sm text-navy placeholder:text-navy-600 focus:outline-none"
            />
            <button
              type="submit"
              className="min-h-[40px] shrink-0 rounded-full bg-forest px-5 text-xs font-semibold text-white hover:bg-forest-light"
            >
              Search
            </button>
          </form>
        )}

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="mt-2 rounded-3xl border border-slate-200 bg-white p-4 shadow-card md:hidden">
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive =
                  pathname === link.href || pathname.startsWith(`${link.href}/`);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex min-h-[48px] items-center rounded-2xl px-4 text-base font-medium transition-colors",
                      isActive
                        ? "bg-accent-soft text-accent"
                        : "text-navy hover:bg-slate-50"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
            <div className="mt-3 border-t border-slate-100 pt-3 flex flex-col gap-2">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-accent px-5 text-base font-semibold text-white transition-colors hover:bg-accent-hover"
              >
                <span>Book a free call</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/services"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] items-center justify-center rounded-full border border-slate-200 bg-white px-5 text-base font-semibold text-navy transition-colors hover:bg-slate-50"
              >
                View services
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
