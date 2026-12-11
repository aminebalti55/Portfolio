import type { Metadata, Viewport } from "next";
import { Host_Grotesk, JetBrains_Mono } from "next/font/google";
import { ViewTransitions } from "next-view-transitions";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { SITE_URL, SITE_NAME, person } from "@/lib/site";
import { MotionRoot } from "@/components/site/Reveal";
import "./globals.css";

const host = Host_Grotesk({ variable: "--font-host", subsets: ["latin", "latin-ext"], weight: ["400", "500", "600", "700"] });
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["400"] });

export const viewport: Viewport = { themeColor: "#100706", colorScheme: "dark" };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Med Amine Balti — Product Engineer",
    template: "%s · Med Amine Balti",
  },
  description:
    "Med Amine Balti is a Tunisia-based product engineer building production SaaS and internal tools end to end with React, Next.js, NestJS and PostgreSQL. Remote, with EU and US overlap.",
  keywords: [
    "Med Amine Balti", "product engineer", "full-stack developer", "freelance full-stack engineer",
    "hire full-stack developer", "Next.js developer", "React developer",
    "TypeScript", "NestJS", "PostgreSQL", "SaaS developer", "remote contract developer",
  ],
  authors: [{ name: person.name, url: SITE_URL }],
  creator: person.name,
  publisher: person.name,
  alternates: { canonical: SITE_URL },
  icons: { icon: [{ url: "/brand/logo.svg", type: "image/svg+xml" }], shortcut: "/brand/logo.svg" },
  category: "technology",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "Med Amine Balti — Product Engineer",
    description: "Senior product engineering for complex SaaS and internal tools, owned end to end.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Med Amine Balti — Product Engineer",
    description: "Senior product engineering for complex SaaS and internal tools, owned end to end.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

// Runs before first paint: the intro plays once per session, on the home page only.
const introGate = `try{var d=document.documentElement;if(location.pathname!=="/"||sessionStorage.getItem("intro")||matchMedia("(prefers-reduced-motion: reduce)").matches)d.dataset.intro="skip"}catch(e){document.documentElement.dataset.intro="skip"}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <ViewTransitions>
      <html lang="en" className={`${host.variable} ${mono.variable}`} suppressHydrationWarning>
        <head>
          <script dangerouslySetInnerHTML={{ __html: introGate }} />
          <noscript><style>{`.intro-screen{display:none}`}</style></noscript>
        </head>
        <body>
          <MotionRoot>{children}</MotionRoot>
          <Analytics />
          <SpeedInsights />
        </body>
      </html>
    </ViewTransitions>
  );
}
