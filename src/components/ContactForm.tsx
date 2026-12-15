"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { SERVICES } from "@/data/site-content";
import type { ServiceItem } from "@/types/catalog";

interface ContactFormProps {
  defaultService?: string;
  services?: ServiceItem[];
}

declare global {
  interface Window {
    turnstile?: {
      render: (
        el: HTMLElement,
        opts: { sitekey: string; callback: (token: string) => void }
      ) => string;
    };
  }
}

export function ContactForm({
  defaultService = "",
  services = SERVICES,
}: ContactFormProps) {
  const [name, setName] = useState("");
  const [contactChannel, setContactChannel] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [serviceNeeded, setServiceNeeded] = useState(
    services.some((s) => s.slug === defaultService)
      ? defaultService
      : services[0]?.slug || ""
  );
  const [budgetRange, setBudgetRange] = useState("");
  const [message, setMessage] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const turnstileRef = useRef<HTMLDivElement | null>(null);
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  useEffect(() => {
    if (!siteKey || !turnstileRef.current) return;

    const existing = document.getElementById("cf-turnstile-script");
    if (!existing) {
      const script = document.createElement("script");
      script.id = "cf-turnstile-script";
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
      script.async = true;
      script.onload = () => {
        if (window.turnstile && turnstileRef.current) {
          window.turnstile.render(turnstileRef.current, {
            sitekey: siteKey,
            callback: (token) => setTurnstileToken(token),
          });
        }
      };
      document.head.appendChild(script);
    } else if (window.turnstile && turnstileRef.current) {
      window.turnstile.render(turnstileRef.current, {
        sitekey: siteKey,
        callback: (token) => setTurnstileToken(token),
      });
    }
  }, [siteKey]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          contactChannel,
          businessType,
          serviceNeeded,
          budgetRange: budgetRange || undefined,
          message,
          turnstileToken: turnstileToken || undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Please check your details and try again.");
        return;
      }

      setSubmittedName(name.trim());
      setName("");
      setContactChannel("");
      setBusinessType("");
      setBudgetRange("");
      setMessage("");
      setTurnstileToken("");
    } catch {
      setError("Network error. Please try again in a moment.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedName) {
    return (
      <div className="rounded-3xl border border-emerald-200 bg-emerald-50/70 p-7 sm:p-9">
        <CheckCircle2 className="h-8 w-8 text-emerald-600" aria-hidden="true" />
        <h2 className="mt-4 text-2xl font-bold text-navy">
          Enquiry received, {submittedName}
        </h2>
        <p className="mt-2 text-base leading-relaxed text-navy-700">
          Thank you for reaching out. I will review your message and reply
          directly within one business day.
        </p>
        <button
          type="button"
          onClick={() => setSubmittedName(null)}
          className="mt-6 inline-flex min-h-[44px] items-center rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-slate-50"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-8"
      noValidate
    >
      {error && (
        <div
          role="alert"
          className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-800"
        >
          {error}
        </div>
      )}

      <div>
        <label
          htmlFor="contact-name"
          className="block text-sm font-semibold text-navy"
        >
          Your name <span className="text-rose-600">*</span>
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Rohan Kulkarni"
          className="mt-1.5 block min-h-[48px] w-full rounded-2xl border border-slate-200 bg-surface-subtle px-4 text-base text-navy placeholder:text-slate-400 focus:border-accent focus:bg-white focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="contact-channel"
          className="block text-sm font-semibold text-navy"
        >
          Email or WhatsApp number <span className="text-rose-600">*</span>
        </label>
        <input
          id="contact-channel"
          name="contactChannel"
          type="text"
          required
          value={contactChannel}
          onChange={(e) => setContactChannel(e.target.value)}
          placeholder="e.g. rohan@company.com or +91 98..."
          className="mt-1.5 block min-h-[48px] w-full rounded-2xl border border-slate-200 bg-surface-subtle px-4 text-base text-navy placeholder:text-slate-400 focus:border-accent focus:bg-white focus:outline-none"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="business-type"
            className="block text-sm font-semibold text-navy"
          >
            Business type <span className="text-rose-600">*</span>
          </label>
          <input
            id="business-type"
            name="businessType"
            type="text"
            required
            value={businessType}
            onChange={(e) => setBusinessType(e.target.value)}
            placeholder="e.g. Clinic, Agency, D2C brand"
            className="mt-1.5 block min-h-[48px] w-full rounded-2xl border border-slate-200 bg-surface-subtle px-4 text-base text-navy placeholder:text-slate-400 focus:border-accent focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="service-needed"
            className="block text-sm font-semibold text-navy"
          >
            Service needed <span className="text-rose-600">*</span>
          </label>
          <select
            id="service-needed"
            name="serviceNeeded"
            value={serviceNeeded}
            onChange={(e) => setServiceNeeded(e.target.value)}
            className="mt-1.5 block min-h-[48px] w-full rounded-2xl border border-slate-200 bg-surface-subtle px-4 text-base text-navy focus:border-accent focus:bg-white focus:outline-none"
          >
            {services.map((service) => (
              <option key={service.slug} value={service.slug}>
                {service.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="budget-range"
          className="block text-sm font-semibold text-navy"
        >
          Budget range{" "}
          <span className="font-normal text-navy-600">(optional)</span>
        </label>
        <select
          id="budget-range"
          name="budgetRange"
          value={budgetRange}
          onChange={(e) => setBudgetRange(e.target.value)}
          className="mt-1.5 block min-h-[48px] w-full rounded-2xl border border-slate-200 bg-surface-subtle px-4 text-base text-navy focus:border-accent focus:bg-white focus:outline-none"
        >
          <option value="">Prefer to discuss on a call</option>
          <option value="Under ₹25,000 / $300">Under ₹25,000 / $300</option>
          <option value="₹25,000 – ₹75,000 / $300 – $900">
            ₹25,000 – ₹75,000 / $300 – $900
          </option>
          <option value="₹75,000 – ₹2,00,000 / $900 – $2,400">
            ₹75,000 – ₹2,00,000 / $900 – $2,400
          </option>
          <option value="₹2,00,000+ / $2,400+">₹2,00,000+ / $2,400+</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-semibold text-navy"
        >
          What would you like to automate or build?{" "}
          <span className="text-rose-600">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Briefly describe the manual task, customer bottleneck, or system you need."
          className="mt-1.5 block w-full rounded-2xl border border-slate-200 bg-surface-subtle p-4 text-base text-navy placeholder:text-slate-400 focus:border-accent focus:bg-white focus:outline-none"
        />
      </div>

      {siteKey && <div ref={turnstileRef} className="pt-1" />}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-accent-hover disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Sending enquiry…</span>
          </>
        ) : (
          <span>Book a free call / Send enquiry</span>
        )}
      </button>
    </form>
  );
}
