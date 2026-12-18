/** Card copy for /work and the "next project" links. Order = the order on the page. */
export type WorkCard = {
  slug: string;
  title: string;
  category: string;
  line: string;
  meta: string;
  image: string;
  own?: boolean;
  nda?: boolean;
  contain?: boolean;
};

export const featured = {
  slug: "compass",
  title: "Every vehicle in the fleet, tracked live",
  line: "Fleet tracking platform. Tunisia, 2026 to now.",
  chips: ["Next.js", "Hono", "PostgreSQL", "AI assistant"],
  image: "/images/projects/compass/current-2026/overview.jpg",
  logo: "/images/projects/brand-2026/compass-white.svg",
};

export const cards: WorkCard[] = [
  { slug: "invoicebirds", title: "InvoiceBirds", category: "Invoicing and billing app", line: "Proposals, invoices, payments and expenses in one place for freelancers and small businesses.", meta: "United Kingdom, Feb to Sep 2025", image: "/images/projects/invoicebirds/current-2026/dashboard.jpg" },
  { slug: "autoally", title: "AutoAlly", category: "Used-car marketplace", line: "Buyers check the seller and the car before any money moves.", meta: "Remote, 2025", image: "/images/projects/autoally/live-2026/marketplace-listings.png" },
  { slug: "fledem", title: "FLEDEM for FEV", category: "Fleet analytics platform", line: "Tools FEV engineers use to analyse the data coming off test vehicles.", meta: "Germany, Sep 2025 to Jan 2026", image: "/images/projects/brand-2026/fev.svg", nda: true },
  { slug: "easyrhis", title: "EasyRHIS", category: "HR platform for restaurant groups", line: "Schedules, staff records and payroll for franchise restaurants.", meta: "Tunisia, 2024", image: "/images/projects/easyrhis/dashbiard.png" },
  { slug: "romorquage", title: "Mont Rapido", category: "Towing service website", line: "Stranded drivers in Montréal reach dispatch and share where they are.", meta: "Montréal, 2025", image: "/images/projects/live-screenshots/romorquage-live-01-hero.png" },
  { slug: "qartia", title: "QARTIA", category: "Olive oil brand website", line: "A website for a Tunisian olive oil brand, in English, French and Arabic.", meta: "Tunisia, 2026", image: "/images/projects/qartia/site-2026/cover.webp" },
  { slug: "pulse", title: "Pulse", category: "Lead-finding tool", line: "Twelve lead sources feeding one inbox I can review fast.", meta: "My own product, 2026", image: "/images/projects/pulse/pulse-01-inbox-overview.png", own: true },
  { slug: "fallen-throne", title: "Fallen Throne", category: "Live bidding game", line: "A pixel-art leaderboard where the highest bidder takes the throne.", meta: "My own product, 2026", image: "/images/projects/fallen-throne/live/board-desktop-1440.avif", own: true },
  { slug: "cassandra", title: "Cassandra", category: "Health records app", line: "A private place to keep medical notes and get ready for appointments.", meta: "My own product, 2025", image: "/images/projects/cassandra/dashboard.png", own: true },
  { slug: "atlas", title: "Atlas", category: "Personal finance app", line: "The spending and savings tracker I built for my own money.", meta: "My own product, 2025", image: "/images/projects/Atlas/dashboard.png", own: true },
];

const order = ["compass", ...cards.map(c => c.slug)];
const compassCard: WorkCard = { slug: "compass", title: "Compass Solutions", category: "Fleet tracking platform", line: "Live GPS tracking, alerts, maintenance and fuel for vehicle fleets.", meta: "Tunisia, 2026 to now", image: featured.image };

export function cardFor(slug: string): WorkCard {
  return slug === "compass" ? compassCard : cards.find(c => c.slug === slug)!;
}

export function nextCard(slug: string): WorkCard {
  return cardFor(order[(order.indexOf(slug) + 1) % order.length]);
}
