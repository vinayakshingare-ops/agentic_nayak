import fs from "fs";
import path from "path";
import { CONTACT_CONFIG, SITE_META } from "@/data/site-content";
import type { ContactConfig } from "@/types/catalog";

export interface SiteMetaConfig {
  brand: string;
  owner: string;
  location: string;
  heroHeadline: string;
  heroSubtext: string;
}

export interface LocalOverrides {
  siteMeta?: Partial<SiteMetaConfig>;
  contact?: Partial<ContactConfig>;
}

const OVERRIDES_PATH = path.join(process.cwd(), "src", "data", "local-overrides.json");

export const DEFAULT_SITE_META: SiteMetaConfig = {
  brand: SITE_META.brand,
  owner: SITE_META.owner,
  location: SITE_META.location,
  heroHeadline: "AI agents that handle your repetitive work",
  heroSubtext:
    "I help business owners save hours every week with faster customer replies, fewer manual handoffs, and reliable software built around your operations.",
};

export function readLocalOverrides(): LocalOverrides {
  try {
    if (!fs.existsSync(OVERRIDES_PATH)) return {};
    const raw = fs.readFileSync(OVERRIDES_PATH, "utf8");
    return JSON.parse(raw) as LocalOverrides;
  } catch {
    return {};
  }
}

export function writeLocalOverrides(next: LocalOverrides) {
  fs.mkdirSync(path.dirname(OVERRIDES_PATH), { recursive: true });
  fs.writeFileSync(OVERRIDES_PATH, JSON.stringify(next, null, 2), "utf8");
}

export function getLocalSiteMeta(): SiteMetaConfig {
  const overrides = readLocalOverrides();
  return {
    ...DEFAULT_SITE_META,
    ...(overrides.siteMeta || {}),
  };
}

export function getLocalContactConfig(): ContactConfig {
  const overrides = readLocalOverrides();
  return {
    ...CONTACT_CONFIG,
    ...(overrides.contact || {}),
  };
}
