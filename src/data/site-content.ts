import type { ContactConfig, FaqItem, ServiceItem, WorkItem } from "@/types/catalog";

export const SITE_META = {
  brand: "Nayak Catalog",
  owner: "Vinayak Shingare",
  location: "Pune, India",
  title: "Nayak Catalog — AI Agents & Business Automation by Vinayak Shingare",
  description:
    "I build AI agents, customer support chatbots, workflow automations, computer vision systems, and web apps that save your team hours of repetitive work.",
};

export const CONTACT_CONFIG: ContactConfig = {
  whatsapp: "[ADD]",
  email: "[ADD]",
  bookingUrl: "[ADD]",
};

export const PROBLEMS = [
  {
    id: "slow-replies",
    title: "Slow customer replies",
    description:
      "Enquiries sit unanswered for hours because your team is busy with daily operations, costing you warm leads.",
    tone: "blue" as const,
  },
  {
    id: "manual-entry",
    title: "Manual data entry",
    description:
      "Copying details from emails, PDFs, invoices, and WhatsApp messages into spreadsheets wastes hours every week.",
    tone: "amber" as const,
  },
  {
    id: "scattered-leads",
    title: "Scattered leads",
    description:
      "Messages arrive across forms, email, and chat with no single place to track who was followed up and who wasn’t.",
    tone: "rose" as const,
  },
  {
    id: "repetitive-reports",
    title: "Repetitive reports",
    description:
      "Pulling numbers from multiple tools every Monday morning to build the same summary takes focus away from real work.",
    tone: "emerald" as const,
  },
];

export const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Free call",
    description:
      "We walk through your current process in 20 minutes and pinpoint where time is being lost.",
  },
  {
    step: "02",
    title: "Proposal",
    description:
      "You receive a clear written scope, timeline, and fixed price before any work starts.",
  },
  {
    step: "03",
    title: "Build",
    description:
      "I build the system and share regular working demos so you can test and give feedback early.",
  },
  {
    step: "04",
    title: "Delivery and support",
    description:
      "Your team gets full handover, documentation, and post-launch support so everything keeps running smoothly.",
  },
];

export const WHY_WORK_WITH_ME = [
  {
    title: "Direct contact with the builder",
    description:
      "You speak directly with me from day one—no account managers, no handoffs, and no lost context.",
  },
  {
    title: "Clear scope before we begin",
    description:
      "Every project starts with a written list of deliverables, timelines, and responsibilities.",
  },
  {
    title: "Regular working demos",
    description:
      "You see real progress every few days instead of waiting weeks for a surprise reveal.",
  },
  {
    title: "Written terms and full ownership",
    description:
      "Clear payment milestones, revision rounds, confidentiality, and full ownership of your custom code.",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: "ai-agents",
    title: "AI agents",
    shortSummary:
      "Custom digital workers that read incoming requests, look up your records, draft replies, and update your systems automatically.",
    whoItIsFor:
      "Business owners and operations teams spending hours each day triaging messages, qualifying leads, or moving information between tools.",
    problemText:
      "Your team repeats the same multi-step decisions all day—reading an email, checking a sheet, writing a response, and logging an update.",
    whatYouGet: [
      "A custom AI agent tailored to your exact business rules and approval steps",
      "Safe human-in-the-loop review before important messages or actions go out",
      "Clean logging so you can see every action the agent took and why",
      "Handover guide and training for your team",
    ],
    exampleUseCases: [
      "Qualifying incoming enquiries, asking follow-up questions, and booking calls",
      "Reading vendor invoices or order emails and updating your internal tracker",
      "Preparing daily morning summaries of open tasks and pending customer follow-ups",
    ],
    whatINeed: [
      "A 20-minute walkthrough of the task you want offloaded",
      "Sample inputs (emails, sheets, or SOPs) showing how your team handles it today",
      "Access to the tools or accounts the agent should connect with",
    ],
    timeline: null,
    startingPrice: null,
  },
  {
    slug: "ai-chatbots-customer-support",
    title: "AI chatbots and customer support",
    shortSummary:
      "24/7 support assistants trained on your real business policies that answer accurately and hand off complex cases to your team.",
    whoItIsFor:
      "Service businesses, clinics, D2C brands, and agencies receiving repetitive customer questions on their website or messaging channels.",
    problemText:
      "Customers leave when they wait hours for basic answers about pricing, availability, or order status—while your staff answers the same 15 questions daily.",
    whatYouGet: [
      "Support assistant grounded strictly in your approved FAQs, documents, and catalog",
      "Instant lead capture when a visitor wants a quote or callback",
      "Smooth escalation to a human teammate when a question needs personal attention",
      "Conversation logs so you can spot common customer questions",
    ],
    exampleUseCases: [
      "Answering product, pricing, and booking questions on your website around the clock",
      "Guiding prospects through service options and collecting their contact details",
      "Handling first-line support tickets and routing urgent issues to the right person",
    ],
    whatINeed: [
      "Your existing FAQs, brochures, pricing rules, or support transcripts",
      "Your preferred escalation rule (email, WhatsApp, or ticket)",
      "Website or channel access where the assistant will live",
    ],
    timeline: null,
    startingPrice: null,
  },
  {
    slug: "business-workflow-automation",
    title: "Business workflow automation",
    shortSummary:
      "Connect your forms, spreadsheets, CRM, invoicing, and notifications so routine tasks finish automatically in the background.",
    whoItIsFor:
      "Founders and growing teams tired of copy-pasting data between apps and chasing manual follow-ups.",
    problemText:
      "Disconnected tools create silent bottlenecks: leads get missed, invoices go out late, and reporting takes half a day.",
    whatYouGet: [
      "End-to-end automated workflows connecting your existing business tools",
      "Error alerts and retry handling so nothing fails silently",
      "Scheduled daily or weekly summary reports delivered where you work",
      "Clear documentation so your team knows how every flow works",
    ],
    exampleUseCases: [
      "Auto-creating a lead record, sending a welcome email, and notifying your phone on form submit",
      "Generating and sending standard quotes or onboarding checklists after a call",
      "Syncing order updates between your storefront, spreadsheet, and accounting tracker",
    ],
    whatINeed: [
      "A list of the tools you currently use and where manual handoffs happen",
      "One or two real examples of the workflow from start to finish",
      "API or account access for the connected apps",
    ],
    timeline: null,
    startingPrice: null,
  },
  {
    slug: "computer-vision-solutions",
    title: "Computer vision solutions",
    shortSummary:
      "Automated inspection, document scanning, and visual detection systems built for practical operational speed and accuracy.",
    whoItIsFor:
      "Operations, logistics, manufacturing, retail, and healthcare teams dealing with high volumes of images, documents, or visual checks.",
    problemText:
      "Manual visual inspection and reading scanned documents is slow, inconsistent, and hard to scale as volume grows.",
    whatYouGet: [
      "Custom visual detection or document-extraction pipeline tested on your real data",
      "Simple web dashboard or API output that plugs into your existing workflow",
      "Clear accuracy benchmarks on your sample set before final handover",
      "Deployment setup suited to your speed and privacy requirements",
    ],
    exampleUseCases: [
      "Extracting structured fields from scanned bills, receipts, or delivery slips",
      "Flagging surface defects, missing items, or packaging errors on a line",
      "Counting inventory or verifying safety compliance from camera feeds",
    ],
    whatINeed: [
      "Representative sample images, scans, or short video clips from your environment",
      "Clear rules on what needs to be detected, read, or flagged",
      "Where the extracted results should be sent or displayed",
    ],
    timeline: null,
    startingPrice: null,
  },
  {
    slug: "websites-web-mobile-apps",
    title: "Websites and web/mobile apps",
    shortSummary:
      "Fast, mobile-first business websites, client portals, and internal web/mobile apps designed to convert visitors and simplify operations.",
    whoItIsFor:
      "Businesses and founders launching a new service, replacing a slow site, or needing a custom portal for clients and staff.",
    problemText:
      "Generic templates feel slow, confuse visitors, and don’t connect cleanly to your booking, enquiry, or internal workflows.",
    whatYouGet: [
      "Clean, mobile-first design focused on clarity and fast loading",
      "Custom admin or client portal features tailored to how you operate",
      "Lead capture, email notifications, and SEO fundamentals built in",
      "Full source code ownership and launch support",
    ],
    exampleUseCases: [
      "A conversion-focused service website with admin content management",
      "A client portal for sharing proposals, deliverables, and status updates",
      "An internal mobile-friendly web app for field teams or order tracking",
    ],
    whatINeed: [
      "Your business goals, target audience, and key pages or features",
      "Any existing branding, copy, or reference sites you like",
      "Domain and hosting preferences",
    ],
    timeline: null,
    startingPrice: null,
  },
];

export const INITIAL_FAQS: FaqItem[] = [
  {
    id: "faq-1",
    question: "How do we get started?",
    answer:
      "Book a free 20-minute call or send a short message on the Contact page. We will review your workflow, confirm whether automation or a custom build makes sense, and follow up with a clear written proposal.",
  },
  {
    id: "faq-2",
    question: "Do I need to be technical to work with you?",
    answer:
      "No. Everything is explained in plain English, and I handle the technical setup, testing, and handover. You only need to know how your business process works today.",
  },
  {
    id: "faq-3",
    question: "Who owns the code and workflows once built?",
    answer:
      "You do. Upon final payment, you receive full ownership of the custom code, workflows, and documentation built specifically for your business.",
  },
  {
    id: "faq-4",
    question: "How do pricing and timelines work?",
    answer:
      "Every project is scoped upfront with a fixed price and clear milestones—no surprise hourly billing. Smaller automations can take one to two weeks, while larger web apps or custom AI systems take longer depending on scope.",
  },
  {
    id: "faq-5",
    question: "What happens after the project is delivered?",
    answer:
      "I include post-launch support to fix any issues and help your team settle in. Ongoing maintenance or new feature additions can be arranged whenever you need them.",
  },
];

// Empty until Vinayak publishes work via /admin (no seeded or fake projects).
export const PUBLISHED_WORK: WorkItem[] = [];

export const ABOUT_CONTENT = {
  intro:
    "I’m Vinayak Shingare, an independent AI and software builder based in Pune, India. Through Nayak Catalog, I help business owners, startup founders, and agencies replace slow manual work with reliable AI agents, automations, and clean web applications.",
  secondary:
    "When you hire me, you work directly with the person designing, building, and supporting your system. My focus is practical outcomes: faster replies to your customers, fewer copy-paste errors, and hours saved every week.",
  coreSkills: [
    {
      title: "AI agents & support assistants",
      detail:
        "Designing systems that read context, follow your rules, and know when to ask a human.",
    },
    {
      title: "Workflow & operations automation",
      detail:
        "Connecting forms, spreadsheets, email, and internal tools so updates happen automatically.",
    },
    {
      title: "Computer vision & document extraction",
      detail:
        "Turning images, scans, and visual checks into structured, usable data.",
    },
    {
      title: "Websites, portals & web/mobile apps",
      detail:
        "Fast, mobile-first interfaces built for clarity, conversion, and easy management.",
    },
  ],
  principles: [
    "Problem first, technology second—never automate what doesn’t need automating.",
    "Plain English communication and regular working demos.",
    "Written scope, transparent milestones, and full client ownership.",
    "Built to be maintainable so your team isn’t locked into guesswork.",
  ],
};
