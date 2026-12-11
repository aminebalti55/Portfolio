import type { ReactNode } from "react";
import Image from "next/image";
import { Link } from "next-view-transitions";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { StartProject } from "@/components/site/StartProject";
import { GlowTop } from "@/components/site/GlowTop";
import { ArrowDot, Logo } from "@/components/site/ui";

type FieldNoteLayoutProps = {
  number: string;
  category: string;
  title: string;
  description: string;
  date: string;
  readTime: string;
  toc: { id: string; label: string }[];
  takeaways: string[];
  nextNote: { href: string; label: string };
  children: ReactNode;
};

const notes: Record<string, { cat: string; read: string; img: string }> = {
  "/blog/multi-tenant-saas-architecture": { cat: "Architecture", read: "8 min read", img: "/images/2026/note-architecture.webp" },
  "/blog/development-workflow": { cat: "Delivery", read: "6 min read", img: "/images/2026/note-delivery.webp" },
  "/blog/scaling-websocket-signalr": { cat: "Real-time", read: "7 min read", img: "/images/2026/note-realtime.webp" },
};
const byNumber: Record<string, string> = { "01": "/blog/multi-tenant-saas-architecture", "02": "/blog/scaling-websocket-signalr", "03": "/blog/development-workflow" };

export function FieldNoteLayout({ number, title, description, date, toc, takeaways, nextNote, children }: FieldNoteLayoutProps) {
  const self = notes[byNumber[number]];
  const next = notes[nextNote.href];

  return (
    <>
      <Header />
      <main className="field-note">
        <GlowTop />
        <header className="field-note__hero wrap">
          <div className="field-note__intro">
            <div className="field-note__crumbs">
              <Link href="/#notes" className="field-note__back glass"><ArrowLeft size={16} /> All notes</Link>
              <span>{self.cat}</span>
            </div>
            <h1>{title.replace(/\.$/, "")}</h1>
            <p>{description}</p>
            <ul className="field-note__meta">
              <li><Logo size={26} /> Med Amine Balti</li>
              <li>{date}</li>
              <li>{self.read}</li>
            </ul>
          </div>
          <div className="field-note__pic">
            <Image src={self.img} alt="" fill priority sizes="(max-width: 900px) 100vw, 512px" />
          </div>
        </header>

        <div className="field-note__body wrap">
          <article className="field-note__content">
            <aside className="field-note__takeaways" aria-label="The short version">
              <h2>The short version</h2>
              <ol>
                {takeaways.map(t => <li key={t}>{t}</li>)}
              </ol>
            </aside>
            {children}
          </article>
          <nav className="field-note__toc glass" aria-label="In this note">
            <p>In this note</p>
            {toc.map(item => <a href={`#${item.id}`} key={item.id}>{item.label}</a>)}
          </nav>
        </div>

        <section className="wrap field-note__next-wrap">
          <Link href={nextNote.href} className="field-note__next">
            <span className="field-note__next-copy">
              <span className="field-note__small">Next note</span>
              <strong>{nextNote.label}</strong>
              <span className="field-note__small">{next.cat}, {next.read}</span>
              <ArrowDot size={56} />
            </span>
            <span className="field-note__next-pic"><Image src={next.img} alt="" fill sizes="(max-width: 900px) 100vw, 568px" /></span>
          </Link>
        </section>
      </main>
      <StartProject />
      <Footer />
    </>
  );
}
