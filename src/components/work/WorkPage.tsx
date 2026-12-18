"use client";

import { useState } from "react";
import Image from "next/image";
import { Link } from "next-view-transitions";
import { AnimatePresence, motion } from "framer-motion";
import { cards, featured, type WorkCard } from "@/lib/work";
import { GlowTop } from "@/components/site/GlowTop";
import { ArrowDot, Button, Chip } from "@/components/site/ui";
import s from "./work.module.css";

const filters = [
  { key: "all", label: "All", count: 11 },
  { key: "client", label: "Client work", count: 7 },
  { key: "own", label: "My own products", count: 4 },
] as const;

// Picture heights from the design, so the two columns stagger instead of lining up.
const H: Record<string, number> = { invoicebirds: 400, autoally: 306, fledem: 276, easyrhis: 376, romorquage: 376, qartia: 416, pulse: 376, "fallen-throne": 376, cassandra: 306, atlas: 306 };

export function ProjectCard({ c, className }: { c: WorkCard; className?: string }) {
  return (
    <Link href={`/work/${c.slug}`} className={`${s.card} ${className ?? ""}`}>
      <span className={`${s.pic} ${c.nda || c.contain ? s.picPlain : ""}`} style={{ ["--h" as string]: `${H[c.slug] ?? 340}px` }}>
        {c.nda ? (
          <>
            <img src={c.image} alt="FEV" className={s.wordmark} />
            <span className={s.nda}>Product screens are under NDA</span>
          </>
        ) : (
          <Image src={c.image} alt={`${c.title} screen`} fill sizes="(max-width: 900px) 350px, 636px" className={c.contain ? s.imgContain : s.img} />
        )}
      </span>
      <span className={s.body}>
        <span className={s.cat}>{c.category}</span>
        <strong className={s.title}>{c.title}</strong>
        <span className={s.line}>{c.line}</span>
        <span className={s.meta}>
          <span>{c.meta}</span>
          <ArrowDot size={44} />
        </span>
      </span>
    </Link>
  );
}

export function WorkPage() {
  const [f, setF] = useState<(typeof filters)[number]["key"]>("all");
  const list = cards.filter(c => (f === "all" ? true : f === "own" ? c.own : !c.own));
  const cols = [list.filter((_, i) => i % 2 === 0), list.filter((_, i) => i % 2 === 1)];
  const showFeatured = f !== "own";

  return (
    <main className={s.page}>
      <GlowTop />
      <section className={`wrap ${s.hero}`}>
        <div className={s.heroTop}>
          <p className={s.intro}>Eleven projects. Seven built for clients, four of my own. Open one to see what the product does and what my part was.</p>
          <div className={`${s.filter} glass`} role="tablist" aria-label="Filter projects">
            {filters.map(x => (
              <button key={x.key} role="tab" aria-selected={f === x.key} className={f === x.key ? s.on : undefined} onClick={() => setF(x.key)}>
                {x.label} <span>{x.count}</span>
              </button>
            ))}
          </div>
        </div>
        <motion.h1 className={s.display} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}>
          Selected work
        </motion.h1>

        <AnimatePresence initial={false}>
          {showFeatured && (
            <motion.div key="featured" className={s.featured} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, height: 0, marginTop: 0 }} transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}>
              <Image src={featured.image} alt="Compass fleet overview" fill priority sizes="(max-width: 900px) 100vw, 1344px" className={s.featuredImg} />
              <span className={s.featuredShade} aria-hidden="true" />
              <Link href={`/work/${featured.slug}`} className={s.featuredHit} aria-label="Open the Compass case study" />
              <div className={`${s.panel} glass`}>
                <img src={featured.logo} alt="Compass Solutions" className={s.panelLogo} />
                <h2>{featured.title}</h2>
                <p>{featured.line}</p>
                <div className={s.chips}>{featured.chips.map(c => <Chip key={c}>{c}</Chip>)}</div>
                <Button href={`/work/${featured.slug}`}>Open the project</Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <section className={`wrap ${s.grid}`} aria-labelledby="more-heading">
        <div className={s.gridHead}>
          <h2 id="more-heading" className="h2">More projects</h2>
          <p className="lead">Client work first, then the products I built for myself.</p>
        </div>
        <div className={s.cols}>
          {cols.map((col, ci) => (
            <div key={ci} className={s.col}>
              <AnimatePresence mode="popLayout">
                {col.map(c => (
                  <motion.div key={c.slug} layout initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} viewport={{ once: true, margin: "0px 0px -8% 0px" }} transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}>
                    <ProjectCard c={c} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
