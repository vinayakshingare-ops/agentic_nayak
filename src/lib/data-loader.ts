import { unstable_cache } from "next/cache";
import { createClient as createAnonClient } from "@supabase/supabase-js";
import {
  INITIAL_FAQS,
  PUBLISHED_WORK,
  SERVICES,
} from "@/data/site-content";
import {
  DEFAULT_SITE_META,
  getLocalContactConfig,
  getLocalSiteMeta,
  type SiteMetaConfig,
} from "@/lib/local-config";
import type { ContactConfig, FaqItem, ServiceItem, WorkItem } from "@/types/catalog";

function getPublicClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) return null;
  return createAnonClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export const getPublicServices = unstable_cache(
  async (): Promise<ServiceItem[]> => {
    try {
      const supabase = getPublicClient();
      if (!supabase) return SERVICES;

      const { data, error } = await supabase
        .from("services")
        .select("*")
        .eq("is_published", true)
        .order("sort_order", { ascending: true });

      if (error || !data || data.length === 0) return SERVICES;

      return data.map((row) => ({
        slug: row.slug,
        title: row.title,
        shortSummary: row.short_summary,
        whoItIsFor: row.who_it_is_for,
        problemText: row.problem_text,
        whatYouGet: Array.isArray(row.what_you_get) ? row.what_you_get : [],
        exampleUseCases: Array.isArray(row.example_use_cases)
          ? row.example_use_cases
          : [],
        whatINeed: Array.isArray(row.what_i_need) ? row.what_i_need : [],
        timeline: row.timeline || null,
        startingPrice: row.starting_price || null,
      }));
    } catch {
      return SERVICES;
    }
  },
  ["public-services"],
  { tags: ["services"], revalidate: 3600 }
);

export const getPublishedWork = unstable_cache(
  async (): Promise<WorkItem[]> => {
    try {
      const supabase = getPublicClient();
      if (!supabase) return PUBLISHED_WORK;

      const { data, error } = await supabase
        .from("work_items")
        .select("*")
        .eq("status", "published")
        .order("sort_order", { ascending: true })
        .order("published_at", { ascending: false });

      if (error || !data) return PUBLISHED_WORK;

      return data.map((row) => ({
        id: row.id,
        slug: row.slug,
        title: row.title,
        serviceSlug: row.service_slug || "",
        industry: row.industry,
        workType: row.work_type,
        problem: row.problem,
        solution: row.solution,
        result: row.result,
        images: Array.isArray(row.images) ? row.images : [],
        videoUrl: row.video_url || null,
        pdfUrl: row.pdf_url || null,
        liveUrl: row.live_url || null,
        status: row.status,
        isFeatured: Boolean(row.is_featured),
      }));
    } catch {
      return PUBLISHED_WORK;
    }
  },
  ["published-work"],
  { tags: ["work"], revalidate: 3600 }
);

export const getPublicFaqs = unstable_cache(
  async (): Promise<FaqItem[]> => {
    try {
      const supabase = getPublicClient();
      if (!supabase) return INITIAL_FAQS;

      const { data, error } = await supabase
        .from("faqs")
        .select("*")
        .eq("is_published", true)
        .order("sort_order", { ascending: true });

      if (error || !data || data.length === 0) return INITIAL_FAQS;

      return data.map((row) => ({
        id: row.id,
        question: row.question,
        answer: row.answer,
      }));
    } catch {
      return INITIAL_FAQS;
    }
  },
  ["public-faqs"],
  { tags: ["faqs"], revalidate: 3600 }
);

export const getContactConfig = unstable_cache(
  async (): Promise<ContactConfig> => {
    const fallback = getLocalContactConfig();
    try {
      const supabase = getPublicClient();
      if (!supabase) return fallback;

      const { data, error } = await supabase
        .from("site_settings")
        .select("value")
        .eq("key", "contact_info")
        .maybeSingle();

      if (error || !data?.value) return fallback;
      return {
        whatsapp: data.value.whatsapp || fallback.whatsapp,
        email: data.value.email || fallback.email,
        bookingUrl: data.value.bookingUrl || fallback.bookingUrl,
      };
    } catch {
      return fallback;
    }
  },
  ["contact-config"],
  { tags: ["settings"], revalidate: 3600 }
);

export const getSiteMeta = unstable_cache(
  async (): Promise<SiteMetaConfig> => {
    const fallback = getLocalSiteMeta();
    try {
      const supabase = getPublicClient();
      if (!supabase) return fallback;

      const { data, error } = await supabase
        .from("site_settings")
        .select("value")
        .eq("key", "site_meta")
        .maybeSingle();

      if (error || !data?.value) return fallback;
      return {
        ...DEFAULT_SITE_META,
        ...fallback,
        ...data.value,
      };
    } catch {
      return fallback;
    }
  },
  ["site-meta"],
  { tags: ["settings"], revalidate: 3600 }
);
