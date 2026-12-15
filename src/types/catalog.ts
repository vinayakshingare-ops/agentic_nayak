export type WorkType = "Client work" | "Own product" | "Demo";
export type WorkStatus = "draft" | "published";

export interface ServiceItem {
  slug: string;
  title: string;
  shortSummary: string;
  whoItIsFor: string;
  problemText: string;
  whatYouGet: string[];
  exampleUseCases: string[];
  whatINeed: string[];
  timeline: string | null;
  startingPrice: string | null;
}

export interface WorkItem {
  id: string;
  slug: string;
  title: string;
  serviceSlug: string;
  industry: string;
  workType: WorkType;
  problem: string;
  solution: string;
  result: string;
  images: { url: string; alt: string }[];
  videoUrl?: string | null;
  pdfUrl?: string | null;
  liveUrl?: string | null;
  status: WorkStatus;
  isFeatured: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ContactConfig {
  whatsapp: string;
  email: string;
  bookingUrl: string;
}
