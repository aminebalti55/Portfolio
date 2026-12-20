/**
 * Single source of truth for every project.
 *
 * Previously this data existed twice — `clientProjects`/`personalProjects` in
 * app/work/page.tsx and a separate `projects` block in content.ts — and the two
 * had already drifted (Compass carried different descriptions in each). The
 * home page and /work now both read from here.
 *
 * Note there is no per-project `color`. Arbitrary accent colours were the
 * main reason the set read as incoherent; the palette is one accent (#ff5500)
 * plus neutrals, and category is carried by type, not by hue.
 */

export type Project = {
  slug: string;
  title: string;
  /** Short category label — rendered as a letterspaced micro-label. */
  category: string;
  /** "client" work leads; "personal" builds follow. */
  kind: "client" | "personal";
  /** Who it was for. Omitted for solo builds. */
  client?: string;
  region?: string;
  year: string;
  description: string;
  tech: string[];
  liveUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "compass",
    title: "Compass Solutions",
    category: "GPS Fleet Tracking SaaS",
    kind: "client",
    client: "Compass Solutions",
    region: "Tunisia · Remote",
    year: "2026 — Present",
    description:
      "GPS fleet tracking for Tunisian businesses: a live map with trip replay, alerts, traffic fines, zones, fuel and vehicle papers, an assistant that answers in French, English and Tunisian Arabic, and an API for a company’s own software.",
    tech: ["Next.js", "Hono", "TypeScript", "PostgreSQL", "Traccar", "Expo", "AI assistant"],
    liveUrl: "https://www.compasssolutions.ai/",
  },
  {
    slug: "invoicebirds",
    title: "InvoiceBirds",
    category: "Invoicing & Billing SaaS",
    kind: "client",
    client: "INVOICEBIRDS LTD",
    region: "UK · Remote",
    year: "Feb — Sep 2025",
    description:
      "Billing for freelancers and small businesses: proposals, contracts and invoices in one flow, card payments through Stripe, automatic follow-ups, EU e-invoicing, and Birdy, an AI agent that does the busywork inside the app.",
    tech: ["Next.js", "Supabase", "Stripe", "Tailwind CSS"],
    liveUrl: "https://www.invoicebirds.com/",
  },
  {
    slug: "fledem",
    title: "FLEDAM",
    category: "Enterprise Fleet Analytics",
    kind: "client",
    client: "FEV Software GmbH",
    region: "Germany · Remote",
    year: "Sep 2025 — Jan 2026",
    description:
      "Fleet and vehicle-measurement platform for FEV Software GmbH: live vehicle tracking, signal configurations, Python analyses, events and plots. I built sign-in and sessions, company-directory access, admin tools, the scripts editor and event and metric definitions.",
    tech: ["React", "ASP.NET Core", "MongoDB", "SignalR", "Azure", "Plotly"],
  },
  {
    slug: "easyrhis",
    title: "EasyRHIS",
    category: "Multi-Brand HR SaaS",
    kind: "client",
    client: "Multi-brand QSR HR platform",
    region: "Tunisia · Full-time",
    year: "2024",
    // "1,500+ clients" is the figure on RHIS Solutions' own site (visible in
    // easyrhis.png), so it's independently checkable by a prospect.
    description:
      "Multi-tenant workforce software supporting 1,500+ QSR sites, with brand-aware employee data, scheduling, permissions, and payroll workflows.",
    tech: ["Spring Boot", "Angular", "PostgreSQL", "JWT"],
  },
  {
    slug: "autoally",
    title: "AutoAlly",
    category: "Used-Car Marketplace",
    kind: "client",
    client: "Upwork client",
    region: "Remote · International",
    year: "2025",
    description:
      "A verified used-car marketplace combining seller identity checks, inspection-backed listings, secure escrow, messaging, price alerts, and protected delivery workflows.",
    tech: ["Next.js", "NestJS", "Socket.io", "PostgreSQL", "KYC · Escrow · Twilio APIs"],
    liveUrl: "https://www.usedcarmarketplace.io/",
  },
  {
    slug: "qartia",
    title: "QARTIA",
    category: "Olive Oil Brand Website",
    kind: "client",
    client: "QARTIA",
    region: "Tunisia",
    year: "2026",
    description:
      "Website design and development for QARTIA, a Tunisian extra virgin olive oil brand: a fast website in English, French and Arabic, with recipes and a quote form for importers.",
    tech: ["Next.js", "React", "Tailwind CSS", "Vercel"],
    liveUrl: "https://qartiaoliveoil.com/",
  },
  {
    slug: "corpsdor",
    title: "Le Corps d’Or",
    category: "Health Wearables Website",
    kind: "personal",
    region: "Tunisia",
    year: "2026",
    description:
      "Brand and website for Le Corps d’Or, a Tunisian health wearables brand: a glucose patch first, then a ring, a bracelet and a chest strap, all read in one app. Ten pages in French, English and Arabic, with clear per-patch pricing and a waitlist.",
    tech: ["Next.js", "React", "Tailwind CSS", "Motion", "Vercel"],
    liveUrl: "https://corpsdor.com/",
  },
  {
    slug: "romorquage",
    title: "Remorquage Mont Rapido",
    category: "Towing Service · Landing Page",
    kind: "client",
    client: "Mont Rapido Towing Services",
    region: "Canada (Montréal) · Remote",
    year: "2025",
    description:
      "Mobile-first landing page with real-time location mapping for a Montréal towing and roadside-assistance service. Stranded drivers reach dispatch instantly through the request flow.",
    tech: ["Next.js", "Tailwind CSS", "Supabase", "Mapbox"],
    liveUrl: "https://www.remorquagemontrapido.com/",
  },
  {
    slug: "fallen-throne",
    title: "Fallen Throne",
    category: "Competitive Bidding Leaderboard",
    kind: "personal",
    region: "Independent product experiment",
    year: "2026",
    description:
      "A live pixel-art bidding leaderboard where cumulative spend determines who rules the board. Visitors submit a website or social profile, place a Stripe-backed bid, and climb a public hierarchy.",
    tech: ["Next.js", "TypeScript", "Stripe", "Cloudflare Workers", "Durable Objects"],
    liveUrl: "https://fallenthrone.lol/",
  },
  {
    slug: "pulse",
    title: "Pulse",
    category: "Lead-Prospecting Platform",
    kind: "personal",
    region: "Solo build",
    year: "2026",
    description:
      "A solo-built acquisition workspace that turns twelve lead sources into one verified, searchable opportunity inbox with outreach sequences built in.",
    tech: ["Next.js", "FastAPI", "Supabase", "Playwright", "Scrapling"],
  },
  {
    slug: "atlas",
    title: "Atlas",
    category: "Personal Finance",
    kind: "personal",
    region: "Solo build",
    year: "2025",
    description:
      "Wealth-management app for tracking expenses, savings goals, and income — built for my own money triage, then kept building because it was useful.",
    tech: ["React", "Supabase", "Tailwind CSS", "Chart.js"],
    liveUrl: "https://atlas-wealth-app.netlify.app/",
  },
  {
    slug: "cassandra",
    title: "Cassandra",
    category: "Health-Organization Tool",
    kind: "personal",
    region: "Solo build",
    year: "2025",
    description:
      "Helps patients document their medical journey and prepare for doctor appointments — appointment-prep tools and a health document wallet.",
    tech: ["Next.js", "Supabase", "Tailwind CSS", "PostgreSQL"],
  },
];
