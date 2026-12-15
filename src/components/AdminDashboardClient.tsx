"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowDown,
  ArrowUp,
  Copy,
  Download,
  Eye,
  Loader2,
  LogOut,
  Plus,
  Star,
  Trash2,
  Upload,
} from "lucide-react";
import { compressImageFile } from "@/lib/image-compress";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";
import type { WorkType } from "@/types/catalog";

interface DbWorkItem {
  id: string;
  slug: string;
  title: string;
  service_slug: string | null;
  industry: string;
  work_type: WorkType;
  problem: string;
  solution: string;
  result: string;
  images: { url: string; alt: string }[];
  video_url: string | null;
  pdf_url: string | null;
  live_url: string | null;
  status: "draft" | "published";
  is_featured: boolean;
  sort_order: number;
}

interface DbServiceItem {
  id: string;
  slug: string;
  title: string;
  short_summary: string;
  who_it_is_for: string;
  problem_text: string;
  what_you_get: string[];
  example_use_cases: string[];
  what_i_need: string[];
  timeline: string | null;
  starting_price: string | null;
  is_published: boolean;
  sort_order: number;
}

interface DbFaqItem {
  id: string;
  question: string;
  answer: string;
  sort_order: number;
  is_published: boolean;
}

type LeadStatus =
  | "New"
  | "Replied"
  | "Call booked"
  | "Proposal sent"
  | "Won"
  | "Lost";

interface DbLeadItem {
  id: string;
  name: string;
  contact_channel: string;
  business_type: string;
  service_needed: string;
  budget_range: string | null;
  message: string;
  status: LeadStatus;
  notes: string | null;
  follow_up_date: string | null;
  created_at: string;
}

interface DbShareItem {
  id: string;
  token: string;
  client_label: string;
  work_item_ids: string[];
  is_revoked: boolean;
  expires_at: string | null;
  created_at: string;
}

const LEAD_STATUSES: LeadStatus[] = [
  "New",
  "Replied",
  "Call booked",
  "Proposal sent",
  "Won",
  "Lost",
];

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function AdminDashboardClient({ userEmail }: { userEmail: string }) {
  const router = useRouter();
  const [tab, setTab] = useState<
    "work" | "leads" | "services" | "shares" | "content"
  >("work");
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [workItems, setWorkItems] = useState<DbWorkItem[]>([]);
  const [services, setServices] = useState<DbServiceItem[]>([]);
  const [faqs, setFaqs] = useState<DbFaqItem[]>([]);
  const [leads, setLeads] = useState<DbLeadItem[]>([]);
  const [leadFilter, setLeadFilter] = useState<LeadStatus | "All">("All");
  const [shares, setShares] = useState<DbShareItem[]>([]);
  const [shareClientLabel, setShareClientLabel] = useState("");
  const [shareSelectedIds, setShareSelectedIds] = useState<string[]>([]);
  const [analyticsCounts, setAnalyticsCounts] = useState<Record<string, number>>({
    book_call_click: 0,
    view_services_click: 0,
    enquiry_submit: 0,
    whatsapp_click: 0,
  });
  const [contact, setContact] = useState({
    whatsapp: "[ADD]",
    email: "[ADD]",
    bookingUrl: "[ADD]",
  });

  // Work Form State
  const [showWorkForm, setShowWorkForm] = useState(false);
  const [editingWorkId, setEditingWorkId] = useState<string | null>(null);
  const [wTitle, setWTitle] = useState("");
  const [wSlug, setWSlug] = useState("");
  const [wService, setWService] = useState("ai-agents");
  const [wIndustry, setWIndustry] = useState("");
  const [wType, setWType] = useState<WorkType>("Client work");
  const [wProblem, setWProblem] = useState("");
  const [wSolution, setWSolution] = useState("");
  const [wResult, setWResult] = useState("");
  const [wLiveUrl, setWLiveUrl] = useState("");
  const [wVideoUrl, setWVideoUrl] = useState("");
  const [wPdfUrl, setWPdfUrl] = useState("");
  const [wImages, setWImages] = useState<{ url: string; alt: string }[]>([]);
  const [uploadingMedia, setUploadingMedia] = useState(false);
  const [saving, setSaving] = useState(false);

  // Service Form State
  const [showServiceForm, setShowServiceForm] = useState(false);
  const [sId, setSId] = useState<string | undefined>(undefined);
  const [sTitle, setSTitle] = useState("");
  const [sSlug, setSSlug] = useState("");
  const [sSummary, setSSummary] = useState("");
  const [sWho, setSWho] = useState("");
  const [sProblem, setSProblem] = useState("");
  const [sGet, setSGet] = useState("");
  const [sExamples, setSExamples] = useState("");
  const [sNeed, setSNeed] = useState("");
  const [sTimeline, setSTimeline] = useState("");
  const [sPrice, setSPrice] = useState("");

  // FAQ Form State
  const [faqQuestion, setFaqQuestion] = useState("");
  const [faqAnswer, setFaqAnswer] = useState("");

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [wRes, sRes, cRes, lRes, shRes, aRes] = await Promise.all([
        fetch("/api/admin/work"),
        fetch("/api/admin/services"),
        fetch("/api/admin/content"),
        fetch("/api/admin/leads"),
        fetch("/api/admin/shares"),
        fetch("/api/admin/analytics"),
      ]);
      if (wRes.ok) {
        const wData = await wRes.json();
        setWorkItems(wData.items || []);
      }
      if (sRes.ok) {
        const sData = await sRes.json();
        setServices(sData.services || []);
        if (sData.services?.[0]?.slug) {
          setWService((prev) => prev || sData.services[0].slug);
        }
      }
      if (cRes.ok) {
        const cData = await cRes.json();
        setFaqs(cData.faqs || []);
        if (cData.contact) setContact(cData.contact);
      }
      if (lRes.ok) {
        const lData = await lRes.json();
        setLeads(lData.leads || []);
      }
      if (shRes.ok) {
        const shData = await shRes.json();
        setShares(shData.shares || []);
      }
      if (aRes.ok) {
        const aData = await aRes.json();
        if (aData.counts) setAnalyticsCounts(aData.counts);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
  }

  function resetWorkForm() {
    setEditingWorkId(null);
    setWTitle("");
    setWSlug("");
    setWService(services[0]?.slug || "ai-agents");
    setWIndustry("");
    setWType("Client work");
    setWProblem("");
    setWSolution("");
    setWResult("");
    setWLiveUrl("");
    setWVideoUrl("");
    setWPdfUrl("");
    setWImages([]);
    setShowWorkForm(false);
  }

  function startEditWork(item: DbWorkItem) {
    setEditingWorkId(item.id);
    setWTitle(item.title);
    setWSlug(item.slug);
    setWService(item.service_slug || services[0]?.slug || "ai-agents");
    setWIndustry(item.industry);
    setWType(item.work_type);
    setWProblem(item.problem);
    setWSolution(item.solution);
    setWResult(item.result);
    setWLiveUrl(item.live_url || "");
    setWVideoUrl(item.video_url || "");
    setWPdfUrl(item.pdf_url || "");
    setWImages(item.images || []);
    setShowWorkForm(true);
  }

  async function handleFileUpload(
    files: FileList | null,
    kind: "image" | "video" | "pdf"
  ) {
    if (!files || files.length === 0) return;
    setError(null);
    setUploadingMedia(true);
    try {
      for (const rawFile of Array.from(files)) {
        const fileToSend =
          kind === "image" ? await compressImageFile(rawFile) : rawFile;
        const formData = new FormData();
        formData.append("file", fileToSend);
        formData.append("folder", kind);

        const res = await fetch("/api/admin/upload", {
          method: "POST",
          body: formData,
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || "Upload failed.");
          break;
        }
        if (kind === "image") {
          setWImages((prev) => [
            ...prev,
            { url: data.url, alt: wTitle || rawFile.name },
          ]);
        } else if (kind === "video") {
          setWVideoUrl(data.url);
        } else if (kind === "pdf") {
          setWPdfUrl(data.url);
        }
      }
    } finally {
      setUploadingMedia(false);
    }
  }

  async function handleSaveWork(status: "draft" | "published") {
    setError(null);
    setNotice(null);
    setSaving(true);
    try {
      const payload = {
        ...(editingWorkId ? { id: editingWorkId } : {}),
        title: wTitle,
        slug: wSlug || slugify(wTitle),
        serviceSlug: wService,
        industry: wIndustry,
        workType: wType,
        problem: wProblem,
        solution: wSolution,
        result: wResult,
        images: wImages,
        videoUrl: wVideoUrl || null,
        pdfUrl: wPdfUrl || null,
        liveUrl: wLiveUrl || null,
        status,
      };

      const res = await fetch("/api/admin/work", {
        method: editingWorkId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not save work item.");
        return;
      }
      setNotice(
        status === "published" ? "Work published to site." : "Draft saved."
      );
      resetWorkForm();
      await loadAll();
    } finally {
      setSaving(false);
    }
  }

  async function toggleWorkFlag(
    item: DbWorkItem,
    patch: Partial<{ status: "draft" | "published"; isFeatured: boolean; sortOrder: number }>
  ) {
    const res = await fetch("/api/admin/work", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: item.id, ...patch }),
    });
    if (res.ok) await loadAll();
  }

  async function deleteWork(id: string) {
    const res = await fetch(`/api/admin/work?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      setNotice("Work item deleted.");
      await loadAll();
    }
  }

  function startEditService(svc?: DbServiceItem) {
    if (svc) {
      setSId(svc.id);
      setSTitle(svc.title);
      setSSlug(svc.slug);
      setSSummary(svc.short_summary);
      setSWho(svc.who_it_is_for);
      setSProblem(svc.problem_text);
      setSGet((svc.what_you_get || []).join("\n"));
      setSExamples((svc.example_use_cases || []).join("\n"));
      setSNeed((svc.what_i_need || []).join("\n"));
      setSTimeline(svc.timeline || "");
      setSPrice(svc.starting_price || "");
    } else {
      setSId(undefined);
      setSTitle("");
      setSSlug("");
      setSSummary("");
      setSWho("");
      setSProblem("");
      setSGet("");
      setSExamples("");
      setSNeed("");
      setSTimeline("");
      setSPrice("");
    }
    setShowServiceForm(true);
  }

  async function handleSaveService(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSaving(true);
    try {
      const splitLines = (txt: string) =>
        txt
          .split("\n")
          .map((l) => l.trim())
          .filter(Boolean);

      const res = await fetch("/api/admin/services", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...(sId ? { id: sId } : {}),
          title: sTitle,
          slug: sSlug || slugify(sTitle),
          shortSummary: sSummary,
          whoItIsFor: sWho,
          problemText: sProblem,
          whatYouGet: splitLines(sGet),
          exampleUseCases: splitLines(sExamples),
          whatINeed: splitLines(sNeed),
          timeline: sTimeline || null,
          startingPrice: sPrice || null,
          isPublished: true,
          sortOrder: services.length,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not save service.");
        return;
      }
      setNotice("Service saved & live pages updated.");
      setShowServiceForm(false);
      await loadAll();
    } finally {
      setSaving(false);
    }
  }

  async function seedDefaultServices() {
    const res = await fetch("/api/admin/services", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ seedDefaults: true }),
    });
    if (res.ok) {
      setNotice("Loaded the 5 default services into database.");
      await loadAll();
    }
  }

  async function handleSaveContact(e: FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "contact", contact }),
    });
    if (res.ok) {
      setNotice("Contact details updated.");
    }
  }

  async function handleAddFaq(e: FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "faq",
        faq: {
          question: faqQuestion,
          answer: faqAnswer,
          sortOrder: faqs.length,
          isPublished: true,
        },
      }),
    });
    if (res.ok) {
      setFaqQuestion("");
      setFaqAnswer("");
      setNotice("FAQ added.");
      await loadAll();
    }
  }

  async function updateLead(
    id: string,
    patch: Partial<{ status: LeadStatus; notes: string; followUpDate: string | null }>
  ) {
    const res = await fetch("/api/admin/leads", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...patch }),
    });
    if (res.ok) {
      setNotice("Lead updated.");
      await loadAll();
    }
  }

  async function handleCreateShare(e: FormEvent) {
    e.preventDefault();
    setError(null);
    const res = await fetch("/api/admin/shares", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        clientLabel: shareClientLabel,
        workItemIds: shareSelectedIds,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Could not create share link.");
      return;
    }
    setShareClientLabel("");
    setShareSelectedIds([]);
    setNotice("Private share link created.");
    await loadAll();
  }

  async function toggleShareRevoke(id: string, isRevoked: boolean) {
    const res = await fetch("/api/admin/shares", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, isRevoked }),
    });
    if (res.ok) await loadAll();
  }

  return (
    <div className="px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-surface-subtle p-5 sm:flex-row sm:items-center sm:p-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Nayak Admin
            </p>
            <h1 className="mt-1 text-2xl font-bold text-navy">
              Manage work, services &amp; site content
            </h1>
            <p className="mt-0.5 text-xs text-navy-600">{userEmail}</p>
          </div>
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-4 text-sm font-semibold text-navy hover:bg-slate-50"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            <span>Sign out</span>
          </button>
        </div>

        {/* Mobile-friendly Tabs */}
        <div className="mt-6 flex gap-2 overflow-x-auto pb-1">
          {(
            [
              ["work", "Work"],
              ["leads", `Leads (${leads.length})`],
              ["services", "Services & Pricing"],
              ["shares", "Shares & Backup"],
              ["content", "FAQs & Contact"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={cn(
                "min-h-[44px] shrink-0 rounded-full px-5 text-sm font-semibold transition-colors",
                tab === key
                  ? "bg-forest text-white"
                  : "border border-slate-200 bg-white text-navy-700 hover:bg-slate-50"
              )}
            >
              {label}
            </button>
          ))}
        </div>

        {notice && (
          <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900">
            {notice}
          </div>
        )}
        {error && (
          <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-800">
            {error}
          </div>
        )}

        {loading ? (
          <div className="mt-10 flex items-center justify-center py-16 text-navy-600">
            <Loader2 className="h-6 w-6 animate-spin" />
          </div>
        ) : tab === "work" ? (
          <div className="mt-6 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-navy">
                Your work ({workItems.length})
              </h2>
              <button
                type="button"
                onClick={() => {
                  resetWorkForm();
                  setShowWorkForm(true);
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-white hover:bg-accent-hover"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Add work</span>
              </button>
            </div>

            {showWorkForm && (
              <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-card sm:p-7">
                <h3 className="text-lg font-bold text-navy">
                  {editingWorkId ? "Edit work item" : "Add new work"}
                </h3>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-semibold text-navy">
                      Title
                    </label>
                    <input
                      type="text"
                      value={wTitle}
                      onChange={(e) => {
                        setWTitle(e.target.value);
                        if (!editingWorkId) setWSlug(slugify(e.target.value));
                      }}
                      className="mt-1 block min-h-[46px] w-full rounded-2xl border border-slate-200 bg-surface-subtle px-4 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-navy">
                      URL Slug
                    </label>
                    <input
                      type="text"
                      value={wSlug}
                      onChange={(e) => setWSlug(slugify(e.target.value))}
                      className="mt-1 block min-h-[46px] w-full rounded-2xl border border-slate-200 bg-surface-subtle px-4 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-navy">
                      Service
                    </label>
                    <select
                      value={wService}
                      onChange={(e) => setWService(e.target.value)}
                      className="mt-1 block min-h-[46px] w-full rounded-2xl border border-slate-200 bg-surface-subtle px-4 text-sm"
                    >
                      {services.map((s) => (
                        <option key={s.slug} value={s.slug}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-navy">
                      Industry
                    </label>
                    <input
                      type="text"
                      value={wIndustry}
                      onChange={(e) => setWIndustry(e.target.value)}
                      placeholder="e.g. Healthcare, Logistics, Retail"
                      className="mt-1 block min-h-[46px] w-full rounded-2xl border border-slate-200 bg-surface-subtle px-4 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-navy">
                      Type
                    </label>
                    <select
                      value={wType}
                      onChange={(e) => setWType(e.target.value as WorkType)}
                      className="mt-1 block min-h-[46px] w-full rounded-2xl border border-slate-200 bg-surface-subtle px-4 text-sm"
                    >
                      <option value="Client work">Client work</option>
                      <option value="Own product">Own product</option>
                      <option value="Demo">Demo</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-navy">
                      Live link (optional)
                    </label>
                    <input
                      type="url"
                      value={wLiveUrl}
                      onChange={(e) => setWLiveUrl(e.target.value)}
                      placeholder="https://..."
                      className="mt-1 block min-h-[46px] w-full rounded-2xl border border-slate-200 bg-surface-subtle px-4 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-navy">
                    Problem
                  </label>
                  <textarea
                    rows={3}
                    value={wProblem}
                    onChange={(e) => setWProblem(e.target.value)}
                    className="mt-1 block w-full rounded-2xl border border-slate-200 bg-surface-subtle p-3 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-navy">
                    Solution
                  </label>
                  <textarea
                    rows={3}
                    value={wSolution}
                    onChange={(e) => setWSolution(e.target.value)}
                    className="mt-1 block w-full rounded-2xl border border-slate-200 bg-surface-subtle p-3 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-navy">
                    Result
                  </label>
                  <textarea
                    rows={2}
                    value={wResult}
                    onChange={(e) => setWResult(e.target.value)}
                    className="mt-1 block w-full rounded-2xl border border-slate-200 bg-surface-subtle p-3 text-sm"
                  />
                </div>

                {/* Uploads */}
                <div className="grid gap-3 sm:grid-cols-3">
                  <label className="flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-slate-300 bg-surface-subtle px-4 text-xs font-semibold text-navy hover:border-accent">
                    <Upload className="h-4 w-4 text-accent" />
                    <span>
                      {uploadingMedia
                        ? "Compressing…"
                        : `Upload images (${wImages.length})`}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      className="hidden"
                      onChange={(e) =>
                        handleFileUpload(e.target.files, "image")
                      }
                    />
                  </label>

                  <label className="flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-slate-300 bg-surface-subtle px-4 text-xs font-semibold text-navy hover:border-accent">
                    <Upload className="h-4 w-4 text-accent" />
                    <span>{wVideoUrl ? "Video uploaded" : "Upload video"}</span>
                    <input
                      type="file"
                      accept="video/mp4,video/webm"
                      className="hidden"
                      onChange={(e) =>
                        handleFileUpload(e.target.files, "video")
                      }
                    />
                  </label>

                  <label className="flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-slate-300 bg-surface-subtle px-4 text-xs font-semibold text-navy hover:border-accent">
                    <Upload className="h-4 w-4 text-accent" />
                    <span>{wPdfUrl ? "PDF uploaded" : "Upload PDF"}</span>
                    <input
                      type="file"
                      accept="application/pdf"
                      className="hidden"
                      onChange={(e) => handleFileUpload(e.target.files, "pdf")}
                    />
                  </label>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => handleSaveWork("draft")}
                    className="min-h-[46px] rounded-full border border-slate-300 bg-white px-5 text-sm font-semibold text-navy hover:bg-slate-50"
                  >
                    Save draft
                  </button>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => handleSaveWork("published")}
                    className="min-h-[46px] rounded-full bg-accent px-6 text-sm font-semibold text-white hover:bg-accent-hover"
                  >
                    Publish now
                  </button>
                  <button
                    type="button"
                    onClick={resetWorkForm}
                    className="min-h-[46px] rounded-full px-4 text-sm font-medium text-navy-600"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {/* List */}
            {workItems.length === 0 ? (
              <div className="rounded-3xl border border-slate-200 bg-surface-subtle p-8 text-center text-sm text-navy-600">
                No work uploaded yet. Tap <strong>Add work</strong> above when
                you’re ready to publish your first project or demo.
              </div>
            ) : (
              <div className="space-y-3">
                {workItems.map((item, idx) => (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={cn(
                            "rounded-full px-2.5 py-0.5 text-xs font-semibold",
                            item.status === "published"
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-amber-50 text-amber-700"
                          )}
                        >
                          {item.status}
                        </span>
                        <span className="text-xs font-medium text-navy-600">
                          {item.work_type} • {item.industry}
                        </span>
                      </div>
                      <h3 className="mt-1.5 text-base font-bold text-navy">
                        {item.title}
                      </h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        href={`/work/${item.slug}?preview=1`}
                        className="inline-flex min-h-[40px] items-center gap-1 rounded-full border border-slate-200 px-3 text-xs font-semibold text-navy"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Preview
                      </Link>
                      <button
                        type="button"
                        onClick={() => startEditWork(item)}
                        className="min-h-[40px] rounded-full border border-slate-200 px-3 text-xs font-semibold text-navy"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          toggleWorkFlag(item, {
                            status:
                              item.status === "published"
                                ? "draft"
                                : "published",
                          })
                        }
                        className="min-h-[40px] rounded-full bg-forest px-3 text-xs font-semibold text-white"
                      >
                        {item.status === "published" ? "Unpublish" : "Publish"}
                      </button>
                      <button
                        type="button"
                        aria-label="Toggle featured"
                        onClick={() =>
                          toggleWorkFlag(item, {
                            isFeatured: !item.is_featured,
                          })
                        }
                        className={cn(
                          "inline-flex h-10 w-10 items-center justify-center rounded-full border",
                          item.is_featured
                            ? "border-amber-300 bg-amber-50 text-amber-600"
                            : "border-slate-200 text-slate-400"
                        )}
                      >
                        <Star className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Move up"
                        disabled={idx === 0}
                        onClick={() =>
                          toggleWorkFlag(item, {
                            sortOrder: item.sort_order - 1,
                          })
                        }
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-navy-600 disabled:opacity-40"
                      >
                        <ArrowUp className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Move down"
                        onClick={() =>
                          toggleWorkFlag(item, {
                            sortOrder: item.sort_order + 1,
                          })
                        }
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-navy-600"
                      >
                        <ArrowDown className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Delete"
                        onClick={() => deleteWork(item.id)}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-rose-200 text-rose-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : tab === "services" ? (
          <div className="mt-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-navy">
                  Services &amp; product offerings
                </h2>
                <p className="text-xs text-navy-600">
                  Edit existing services, set timelines &amp; starting prices,
                  or add new categories anytime.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {services.length === 0 && (
                  <button
                    type="button"
                    onClick={seedDefaultServices}
                    className="min-h-[44px] rounded-full border border-slate-200 bg-white px-4 text-xs font-semibold text-navy"
                  >
                    Load 5 default services
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => startEditService()}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-accent px-5 text-sm font-semibold text-white"
                >
                  <Plus className="h-4 w-4" />
                  New service
                </button>
              </div>
            </div>

            {showServiceForm && (
              <form
                onSubmit={handleSaveService}
                className="space-y-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-card sm:p-7"
              >
                <h3 className="text-lg font-bold text-navy">
                  {sId ? "Edit service" : "Add service"}
                </h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    required
                    placeholder="Service title (e.g. AI agents)"
                    value={sTitle}
                    onChange={(e) => {
                      setSTitle(e.target.value);
                      if (!sId) setSSlug(slugify(e.target.value));
                    }}
                    className="min-h-[46px] rounded-2xl border border-slate-200 bg-surface-subtle px-4 text-sm"
                  />
                  <input
                    required
                    placeholder="URL slug (e.g. ai-agents)"
                    value={sSlug}
                    onChange={(e) => setSSlug(slugify(e.target.value))}
                    className="min-h-[46px] rounded-2xl border border-slate-200 bg-surface-subtle px-4 text-sm"
                  />
                  <input
                    placeholder="Typical timeline (optional, hidden if blank)"
                    value={sTimeline}
                    onChange={(e) => setSTimeline(e.target.value)}
                    className="min-h-[46px] rounded-2xl border border-slate-200 bg-surface-subtle px-4 text-sm"
                  />
                  <input
                    placeholder="Starting price (optional, hidden if blank)"
                    value={sPrice}
                    onChange={(e) => setSPrice(e.target.value)}
                    className="min-h-[46px] rounded-2xl border border-slate-200 bg-surface-subtle px-4 text-sm"
                  />
                </div>
                <textarea
                  required
                  rows={2}
                  placeholder="Short summary"
                  value={sSummary}
                  onChange={(e) => setSSummary(e.target.value)}
                  className="w-full rounded-2xl border border-slate-200 bg-surface-subtle p-3 text-sm"
                />
                <textarea
                  required
                  rows={2}
                  placeholder="Who it is for"
                  value={sWho}
                  onChange={(e) => setSWho(e.target.value)}
                  className="w-full rounded-2xl border border-slate-200 bg-surface-subtle p-3 text-sm"
                />
                <textarea
                  required
                  rows={2}
                  placeholder="The problem it solves"
                  value={sProblem}
                  onChange={(e) => setSProblem(e.target.value)}
                  className="w-full rounded-2xl border border-slate-200 bg-surface-subtle p-3 text-sm"
                />
                <textarea
                  rows={3}
                  placeholder="What you get (one item per line)"
                  value={sGet}
                  onChange={(e) => setSGet(e.target.value)}
                  className="w-full rounded-2xl border border-slate-200 bg-surface-subtle p-3 text-sm"
                />
                <textarea
                  rows={3}
                  placeholder="Example use cases (one item per line)"
                  value={sExamples}
                  onChange={(e) => setSExamples(e.target.value)}
                  className="w-full rounded-2xl border border-slate-200 bg-surface-subtle p-3 text-sm"
                />
                <textarea
                  rows={3}
                  placeholder="What I need from you (one item per line)"
                  value={sNeed}
                  onChange={(e) => setSNeed(e.target.value)}
                  className="w-full rounded-2xl border border-slate-200 bg-surface-subtle p-3 text-sm"
                />
                <div className="flex gap-3">
                  <button
                    type="submit"
                    disabled={saving}
                    className="min-h-[46px] rounded-full bg-accent px-6 text-sm font-semibold text-white"
                  >
                    Save service
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowServiceForm(false)}
                    className="min-h-[46px] rounded-full px-4 text-sm text-navy-600"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <div className="space-y-3">
              {services.map((svc) => (
                <div
                  key={svc.id}
                  className="flex flex-col justify-between gap-3 rounded-3xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center"
                >
                  <div>
                    <h3 className="text-base font-bold text-navy">
                      {svc.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-navy-600">
                      /services/{svc.slug}
                      {svc.starting_price ? ` • ${svc.starting_price}` : ""}
                      {svc.timeline ? ` • ${svc.timeline}` : ""}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => startEditService(svc)}
                    className="min-h-[40px] rounded-full border border-slate-200 px-4 text-xs font-semibold text-navy"
                  >
                    Edit service
                  </button>
                </div>
              ))}
            </div>
          </div>
        ) : tab === "leads" ? (
          <div className="mt-6 space-y-5">
            <div className="flex flex-wrap gap-2">
              {(["All", ...LEAD_STATUSES] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setLeadFilter(st)}
                  className={cn(
                    "min-h-[38px] rounded-full px-3.5 text-xs font-semibold",
                    leadFilter === st
                      ? "bg-forest text-white"
                      : "border border-slate-200 bg-white text-navy-700"
                  )}
                >
                  {st}
                </button>
              ))}
            </div>

            {leads.filter(
              (l) => leadFilter === "All" || l.status === leadFilter
            ).length === 0 ? (
              <div className="rounded-3xl border border-slate-200 bg-surface-subtle p-8 text-center text-sm text-navy-600">
                No leads in this status yet.
              </div>
            ) : (
              <div className="space-y-4">
                {leads
                  .filter(
                    (l) => leadFilter === "All" || l.status === leadFilter
                  )
                  .map((lead) => (
                    <div
                      key={lead.id}
                      className="space-y-3 rounded-3xl border border-slate-200 bg-white p-5 shadow-card"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <h3 className="text-base font-bold text-navy">
                            {lead.name}
                          </h3>
                          <p className="text-xs text-navy-600">
                            {lead.contact_channel} • {lead.business_type} •{" "}
                            {lead.service_needed}
                            {lead.budget_range ? ` • ${lead.budget_range}` : ""}
                          </p>
                        </div>
                        <select
                          value={lead.status}
                          onChange={(e) =>
                            updateLead(lead.id, {
                              status: e.target.value as LeadStatus,
                            })
                          }
                          className="min-h-[38px] rounded-full border border-slate-200 bg-surface-subtle px-3 text-xs font-semibold text-navy"
                        >
                          {LEAD_STATUSES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </div>

                      <p className="rounded-2xl bg-surface-subtle p-3 text-sm text-navy-700">
                        {lead.message}
                      </p>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <input
                          type="date"
                          defaultValue={lead.follow_up_date || ""}
                          onBlur={(e) =>
                            updateLead(lead.id, {
                              followUpDate: e.target.value || null,
                            })
                          }
                          className="min-h-[42px] rounded-2xl border border-slate-200 bg-surface-subtle px-3 text-xs"
                        />
                        <input
                          type="text"
                          defaultValue={lead.notes || ""}
                          placeholder="Private notes (auto-saves on blur)"
                          onBlur={(e) =>
                            updateLead(lead.id, { notes: e.target.value })
                          }
                          className="min-h-[42px] rounded-2xl border border-slate-200 bg-surface-subtle px-3 text-xs"
                        />
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        ) : tab === "shares" ? (
          <div className="mt-6 space-y-6">
            {/* Analytics Summary */}
            <div className="grid gap-3 sm:grid-cols-4">
              {[
                ["Book call clicks", analyticsCounts.book_call_click],
                ["View services clicks", analyticsCounts.view_services_click],
                ["Enquiries submitted", analyticsCounts.enquiry_submit],
                ["WhatsApp clicks", analyticsCounts.whatsapp_click],
              ].map(([label, val]) => (
                <div
                  key={String(label)}
                  className="rounded-2xl border border-slate-200 bg-white p-4"
                >
                  <p className="text-xs font-medium text-navy-600">{label}</p>
                  <p className="mt-1 text-2xl font-bold text-navy">{val}</p>
                </div>
              ))}
            </div>

            {/* Backup Export */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-slate-200 bg-surface-subtle p-5">
              <div>
                <h2 className="text-base font-bold text-navy">Backup export</h2>
                <p className="text-xs text-navy-600">
                  Download all work, services, FAQs, settings, and leads as JSON.
                </p>
              </div>
              <a
                href="/api/admin/export"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-forest px-5 text-sm font-semibold text-white"
              >
                <Download className="h-4 w-4" />
                Download backup
              </a>
            </div>

            {/* Create Private Share Link */}
            <form
              onSubmit={handleCreateShare}
              className="space-y-4 rounded-3xl border border-slate-200 bg-white p-5"
            >
              <h2 className="text-base font-bold text-navy">
                Create private client share link
              </h2>
              <input
                required
                value={shareClientLabel}
                onChange={(e) => setShareClientLabel(e.target.value)}
                placeholder="Client or company label (e.g. Acme Dental)"
                className="min-h-[46px] w-full rounded-2xl border border-slate-200 bg-surface-subtle px-4 text-sm"
              />
              <div className="space-y-2">
                <p className="text-xs font-semibold text-navy-600">
                  Select work items to include:
                </p>
                {workItems.map((w) => (
                  <label
                    key={w.id}
                    className="flex min-h-[40px] cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200 px-3 text-sm"
                  >
                    <input
                      type="checkbox"
                      checked={shareSelectedIds.includes(w.id)}
                      onChange={(e) => {
                        setShareSelectedIds((prev) =>
                          e.target.checked
                            ? [...prev, w.id]
                            : prev.filter((id) => id !== w.id)
                        );
                      }}
                    />
                    <span>
                      {w.title} ({w.status})
                    </span>
                  </label>
                ))}
              </div>
              <button
                type="submit"
                className="min-h-[44px] rounded-full bg-accent px-5 text-sm font-semibold text-white"
              >
                Generate private link
              </button>
            </form>

            {/* Existing Share Links */}
            <div className="space-y-3">
              {shares.map((sh) => {
                const path = `/share/${sh.token}`;
                return (
                  <div
                    key={sh.id}
                    className="flex flex-col justify-between gap-3 rounded-3xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="text-sm font-bold text-navy">
                        {sh.client_label}{" "}
                        {sh.is_revoked && (
                          <span className="ml-2 rounded-full bg-rose-50 px-2 py-0.5 text-xs text-rose-700">
                            Revoked
                          </span>
                        )}
                      </p>
                      <p className="mt-0.5 break-all text-xs text-navy-600">
                        {path}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard?.writeText(
                            `${window.location.origin}${path}`
                          );
                          setNotice("Share link copied.");
                        }}
                        className="inline-flex min-h-[40px] items-center gap-1 rounded-full border border-slate-200 px-3 text-xs font-semibold text-navy"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          toggleShareRevoke(sh.id, !sh.is_revoked)
                        }
                        className="min-h-[40px] rounded-full border border-slate-200 px-3 text-xs font-semibold text-navy"
                      >
                        {sh.is_revoked ? "Restore" : "Revoke"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="mt-6 space-y-8">
            {/* Contact Settings */}
            <form
              onSubmit={handleSaveContact}
              className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6"
            >
              <h2 className="text-lg font-bold text-navy">
                Direct contact links
              </h2>
              <div className="grid gap-4 sm:grid-cols-3">
                <input
                  value={contact.whatsapp}
                  onChange={(e) =>
                    setContact({ ...contact, whatsapp: e.target.value })
                  }
                  placeholder="WhatsApp number or link"
                  className="min-h-[46px] rounded-2xl border border-slate-200 bg-surface-subtle px-4 text-sm"
                />
                <input
                  value={contact.email}
                  onChange={(e) =>
                    setContact({ ...contact, email: e.target.value })
                  }
                  placeholder="Direct email"
                  className="min-h-[46px] rounded-2xl border border-slate-200 bg-surface-subtle px-4 text-sm"
                />
                <input
                  value={contact.bookingUrl}
                  onChange={(e) =>
                    setContact({ ...contact, bookingUrl: e.target.value })
                  }
                  placeholder="Call booking URL"
                  className="min-h-[46px] rounded-2xl border border-slate-200 bg-surface-subtle px-4 text-sm"
                />
              </div>
              <button
                type="submit"
                className="min-h-[44px] rounded-full bg-forest px-5 text-sm font-semibold text-white"
              >
                Save contact details
              </button>
            </form>

            {/* FAQs */}
            <form
              onSubmit={handleAddFaq}
              className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6"
            >
              <h2 className="text-lg font-bold text-navy">Add FAQ</h2>
              <input
                required
                value={faqQuestion}
                onChange={(e) => setFaqQuestion(e.target.value)}
                placeholder="Question"
                className="min-h-[46px] w-full rounded-2xl border border-slate-200 bg-surface-subtle px-4 text-sm"
              />
              <textarea
                required
                rows={3}
                value={faqAnswer}
                onChange={(e) => setFaqAnswer(e.target.value)}
                placeholder="Plain-English answer"
                className="w-full rounded-2xl border border-slate-200 bg-surface-subtle p-3 text-sm"
              />
              <button
                type="submit"
                className="min-h-[44px] rounded-full bg-accent px-5 text-sm font-semibold text-white"
              >
                Add FAQ
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
