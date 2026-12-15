"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2, ExternalLink, KeyRound, Loader2, Sparkles } from "lucide-react";

export function LocalStudioClient() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [siteMeta, setSiteMeta] = useState({
    brand: "Nayak Catalog",
    owner: "Vinayak Shingare",
    location: "Pune, India",
    heroHeadline: "AI agents that handle your repetitive work",
    heroSubtext: "",
  });

  const [contact, setContact] = useState({
    whatsapp: "[ADD]",
    email: "[ADD]",
    bookingUrl: "[ADD]",
  });

  const [envSet, setEnvSet] = useState<Record<string, boolean>>({});
  const [envInputs, setEnvInputs] = useState({
    NEXT_PUBLIC_SUPABASE_URL: "",
    NEXT_PUBLIC_SUPABASE_ANON_KEY: "",
    SUPABASE_SERVICE_ROLE_KEY: "",
    RESEND_API_KEY: "",
    RESEND_FROM_EMAIL: "",
    OWNER_NOTIFICATION_EMAIL: "",
    NEXT_PUBLIC_TURNSTILE_SITE_KEY: "",
    TURNSTILE_SECRET_KEY: "",
    NEXT_PUBLIC_SITE_URL: "http://localhost:3000",
  });

  useEffect(() => {
    fetch("/api/local-studio")
      .then((r) => r.json())
      .then((data) => {
        if (data.siteMeta) setSiteMeta(data.siteMeta);
        if (data.contact) setContact(data.contact);
        if (data.envSet) setEnvSet(data.envSet);
        if (data.envPublic) {
          setEnvInputs((prev) => ({ ...prev, ...data.envPublic }));
        }
      })
      .finally(() => setLoading(false));
  }, []);

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setNotice(null);
    setError(null);

    try {
      const res = await fetch("/api/local-studio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          siteMeta,
          contact,
          envUpdates: envInputs,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not save settings.");
        return;
      }

      setNotice(
        data.syncedToSupabase
          ? "Saved locally AND synced directly to your live Supabase database!"
          : "Saved locally! Add your Supabase keys below to also sync changes directly to your live site."
      );
    } catch {
      setError("Failed to save settings.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24 text-navy-600">
        <Loader2 className="h-6 w-6 animate-spin" />
      </div>
    );
  }

  return (
    <div className="px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="rounded-3xl bg-gradient-to-r from-forest to-navy p-6 text-white shadow-card sm:p-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-200">
            <Sparkles className="h-3.5 w-3.5" />
            Localhost Only • No Coding Needed
          </div>
          <h1 className="mt-3 text-2xl font-bold sm:text-3xl">
            Local Website Studio
          </h1>
          <p className="mt-2 text-sm text-slate-200">
            Change your website name, WhatsApp/email, hero text, and live API
            keys from one place. When Supabase keys are set, changes sync to
            your live website too.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-white/15 px-4 text-xs font-semibold text-white hover:bg-white/25"
            >
              <span>View Website</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/admin"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-accent px-4 text-xs font-semibold text-white hover:bg-accent-hover"
            >
              <span>Open /admin (Work &amp; Services)</span>
            </Link>
          </div>
        </div>

        {notice && (
          <div className="flex items-center gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
            <span>{notice}</span>
          </div>
        )}
        {error && (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-800">
            {error}
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-6">
          {/* Website Name & Hero */}
          <section className="space-y-4 rounded-3xl border border-amber-200/80 bg-[#FFFDF5] p-6 shadow-card">
            <h2 className="text-lg font-bold text-navy">
              1. Website Name &amp; Hero Text
            </h2>
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold text-navy-600">
                  Website / Brand Name
                </label>
                <input
                  required
                  value={siteMeta.brand}
                  onChange={(e) =>
                    setSiteMeta({ ...siteMeta, brand: e.target.value })
                  }
                  className="mt-1 min-h-[44px] w-full rounded-2xl border border-slate-200 bg-white px-3.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy-600">
                  Your Name
                </label>
                <input
                  required
                  value={siteMeta.owner}
                  onChange={(e) =>
                    setSiteMeta({ ...siteMeta, owner: e.target.value })
                  }
                  className="mt-1 min-h-[44px] w-full rounded-2xl border border-slate-200 bg-white px-3.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy-600">
                  City / Location
                </label>
                <input
                  required
                  value={siteMeta.location}
                  onChange={(e) =>
                    setSiteMeta({ ...siteMeta, location: e.target.value })
                  }
                  className="mt-1 min-h-[44px] w-full rounded-2xl border border-slate-200 bg-white px-3.5 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-navy-600">
                Main Hero Headline
              </label>
              <input
                required
                value={siteMeta.heroHeadline}
                onChange={(e) =>
                  setSiteMeta({ ...siteMeta, heroHeadline: e.target.value })
                }
                className="mt-1 min-h-[44px] w-full rounded-2xl border border-slate-200 bg-white px-3.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-navy-600">
                Hero Subtext
              </label>
              <textarea
                required
                rows={2}
                value={siteMeta.heroSubtext}
                onChange={(e) =>
                  setSiteMeta({ ...siteMeta, heroSubtext: e.target.value })
                }
                className="mt-1 w-full rounded-2xl border border-slate-200 bg-white p-3.5 text-sm"
              />
            </div>
          </section>

          {/* Direct Contact Details */}
          <section className="space-y-4 rounded-3xl border border-pink-200/80 bg-pink-50/70 p-6 shadow-card">
            <h2 className="text-lg font-bold text-navy">
              2. Your Contact Details (Shown on Contact Page)
            </h2>
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold text-navy-600">
                  WhatsApp Number / Link
                </label>
                <input
                  required
                  value={contact.whatsapp}
                  onChange={(e) =>
                    setContact({ ...contact, whatsapp: e.target.value })
                  }
                  placeholder="+91 98..."
                  className="mt-1 min-h-[44px] w-full rounded-2xl border border-slate-200 bg-white px-3.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy-600">
                  Business Email
                </label>
                <input
                  required
                  value={contact.email}
                  onChange={(e) =>
                    setContact({ ...contact, email: e.target.value })
                  }
                  placeholder="you@domain.com"
                  className="mt-1 min-h-[44px] w-full rounded-2xl border border-slate-200 bg-white px-3.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy-600">
                  Call Booking Link (Calendly / Cal.com)
                </label>
                <input
                  required
                  value={contact.bookingUrl}
                  onChange={(e) =>
                    setContact({ ...contact, bookingUrl: e.target.value })
                  }
                  placeholder="https://cal.com/..."
                  className="mt-1 min-h-[44px] w-full rounded-2xl border border-slate-200 bg-white px-3.5 text-sm"
                />
              </div>
            </div>
          </section>

          {/* Live API Keys */}
          <section className="space-y-4 rounded-3xl border border-slate-200 bg-[#FFFDF5] p-6 shadow-card">
            <div className="flex items-center gap-2">
              <KeyRound className="h-5 w-5 text-accent" />
              <h2 className="text-lg font-bold text-navy">
                3. Live Keys (.env.local)
              </h2>
            </div>
            <p className="text-xs text-navy-600">
              Leave any secret box blank if it is already saved and you don’t
              want to overwrite it.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              {(
                [
                  ["NEXT_PUBLIC_SUPABASE_URL", "Supabase Project URL", "text"],
                  ["NEXT_PUBLIC_SUPABASE_ANON_KEY", "Supabase Anon Key", "password"],
                  ["SUPABASE_SERVICE_ROLE_KEY", "Supabase Service Role Key", "password"],
                  ["RESEND_API_KEY", "Resend API Key (for emails)", "password"],
                  ["OWNER_NOTIFICATION_EMAIL", "Your Email (for new lead alerts)", "email"],
                  ["RESEND_FROM_EMAIL", "Sender Email (optional)", "text"],
                  ["NEXT_PUBLIC_TURNSTILE_SITE_KEY", "Turnstile Site Key", "text"],
                  ["TURNSTILE_SECRET_KEY", "Turnstile Secret Key", "password"],
                  ["NEXT_PUBLIC_SITE_URL", "Live Website URL", "text"],
                ] as const
              ).map(([key, label, type]) => (
                <div key={key}>
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-navy-600">
                      {label}
                    </label>
                    {envSet[key] && (
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                        Saved
                      </span>
                    )}
                  </div>
                  <input
                    type={type}
                    value={envInputs[key]}
                    onChange={(e) =>
                      setEnvInputs({ ...envInputs, [key]: e.target.value })
                    }
                    placeholder={envSet[key] ? "•••••••• (already set)" : "Paste key here"}
                    className="mt-1 min-h-[44px] w-full rounded-2xl border border-slate-200 bg-white px-3.5 text-sm"
                  />
                </div>
              ))}
            </div>
          </section>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-accent px-6 text-base font-semibold text-white shadow-lg transition-colors hover:bg-accent-hover disabled:opacity-60"
          >
            {saving && <Loader2 className="h-4 w-4 animate-spin" />}
            <span>Save Locally &amp; Sync to Live Website</span>
          </button>
        </form>
      </div>
    </div>
  );
}
