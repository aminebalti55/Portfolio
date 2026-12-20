"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useTransitionRouter } from "next-view-transitions";
import { Button, Chip } from "@/components/site/ui";
import s from "./home.module.css";

const items = [
  { slug: "fledem", name: "FEV", logo: "/images/projects/brand-2026/fev.svg", screen: "/images/projects/fledem/cover-brand.webp", line: "FEV engineers follow their test vehicles live and analyse the data they record.", tech: ["React", "ASP.NET Core", "MongoDB", "SignalR"] },
  { slug: "invoicebirds", name: "InvoiceBirds", logo: "/images/projects/brand-2026/invoicebirds.svg", screen: "/images/projects/invoicebirds/app-2026/cover-brand.webp", line: "Proposals, contracts, invoices and card payments in one place. Birdy, its AI agent, builds an invoice from a voice note or a one-line message.", tech: ["Next.js", "Supabase", "Stripe", "Tailwind CSS"] },
  { slug: "compass", name: "Compass", logo: "/images/projects/brand-2026/compass-white.svg", screen: "/images/projects/compass/app-2026/cover-brand.webp", line: "One live map for the whole fleet, with alerts when something's off.", tech: ["Next.js", "Hono", "PostgreSQL", "Traccar", "Expo"] },
  { slug: "easyrhis", name: "RHIS", logo: "/images/projects/brand-2026/rhis.png", screen: "/images/projects/easyrhis/cover-brand.webp", line: "Schedules, staff records and payroll for franchise restaurants.", tech: ["Spring Boot", "Angular", "PostgreSQL"] },
  { slug: "qartia", name: "QARTIA", logo: "/images/projects/brand-2026/qartia.svg", screen: "/images/projects/qartia/site-2026/cover-brand.webp", line: "A Tunisian olive oil brand, online in English, French and Arabic.", tech: ["Next.js", "React", "Tailwind CSS"] },
  { slug: "corpsdor", name: "Le Corps d’Or", logo: "/images/projects/brand-2026/corpsdor.svg", screen: "/images/projects/corpsdor/site-2026/cover-brand.webp", line: "A Tunisian health wearables brand: patch, ring, bracelet and chest strap, one app.", tech: ["Next.js", "Tailwind CSS", "Motion"] },
  { slug: "romorquage", name: "Mont Rapido", logo: "/images/projects/brand-2026/romorquage.webp", screen: "/images/projects/romorquage/cover-brand.webp", line: "Stranded drivers in Montréal reach dispatch and share where they are.", tech: ["Next.js", "Supabase", "Mapbox"] },
];

// Cards sit on a big circle below the stage; the active one is at the top.
// Angles for slots -2..2; fractional slots (mid-drag) interpolate between them.
const ANGLES = [-54, -32, 0, 32, 54];
const PHONE_ANGLES = [-30, -13, 0, 13, 30];

function place(slot: number, phone: boolean) {
  const A = phone ? PHONE_ANGLES : ANGLES;
  const t = Math.max(-2.6, Math.min(2.6, slot));
  const lo = Math.max(-2, Math.min(1, Math.floor(t)));
  const deg = A[lo + 2] + (A[lo + 3] - A[lo + 2]) * (t - lo);
  const R = phone ? 1400 : 1000;
  const rad = (deg * Math.PI) / 180;
  const d = Math.abs(t);
  return {
    x: R * Math.sin(rad),
    y: R * (1 - Math.cos(rad)),
    rotate: deg,
    scale: 1 - 0.23 * Math.min(1, d),
    opacity: phone ? Math.max(0, Math.min(1, 2 - d)) : Math.max(0, Math.min(1, (2.6 - d) / 0.6)),
    zIndex: 10 - Math.round(d),
  };
}

export function WorkArc() {
  const [active, setActive] = useState(2);
  const router = useTransitionRouter();
  const [phone, setPhone] = useState(false);

  useEffect(() => {
    const mq = matchMedia("(max-width: 900px)");
    const on = () => setPhone(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const [pull, setPull] = useState(0); // drag offset in slots
  const dragged = useRef(false);
  const n = items.length;
  const px = phone ? 220 : 400; // drag distance for one card
  const go = (d: number) => setActive(a => (a + d + n) % n);
  const cur = items[active];

  return (
    <section className={s.work} aria-labelledby="work-heading">
      <span className={s.workGlow} aria-hidden="true" />
      <div className={`wrap ${s.workHead}`}>
        <h2 id="work-heading" className="h2">Take a look inside</h2>
        <div className={s.arrows}>
          <button onClick={() => go(-1)} aria-label="Previous project"><ArrowLeft size={20} /></button>
          <button onClick={() => go(1)} className={s.arrowHot} aria-label="Next project"><ArrowRight size={20} /></button>
        </div>
      </div>

      <motion.div
        className={s.arc}
        onPointerDownCapture={() => (dragged.current = false)}
        onPanStart={() => (dragged.current = true)}
        onPan={(_, i) => setPull(Math.max(-2, Math.min(2, i.offset.x / px)))}
        onPanEnd={(_, i) => {
          const p = i.offset.x / px;
          let k = Math.round(p);
          if (!k && (Math.abs(i.offset.x) > 40 || Math.abs(i.velocity.x) > 400)) k = Math.sign(i.offset.x || i.velocity.x);
          setPull(0);
          go(-k);
        }}
      >
        {items.map((it, i) => {
          let slot = i - active;
          if (slot > 2) slot -= n;
          if (slot < -2) slot += n;
          const p = place(slot + pull, phone);
          const isActive = slot === 0;
          return (
            <motion.button
              key={it.slug}
              className={s.card}
              style={{ zIndex: p.zIndex }}
              initial={false}
              animate={{ x: p.x, y: p.y, rotate: p.rotate, scale: p.scale, opacity: p.opacity }}
              transition={pull ? { duration: 0 } : { type: "spring", stiffness: 70, damping: 18 }}
              onClick={() => {
                if (dragged.current) return;
                if (isActive) router.push(`/work/${it.slug}`);
                else setActive(i);
              }}
              aria-label={isActive ? `Open the ${it.name} case study` : `Show ${it.name}`}
            >
              <span className={`${s.tab} ${isActive ? s.tabHot : ""}`}>
                {isActive ? <img src={it.logo} alt="" className={s.tabLogo} draggable={false} /> : it.name}
              </span>
              <span className={s.screen}>
                <Image src={it.screen} alt={`${it.name} product screen`} fill sizes="(max-width: 900px) 330px, 520px" className={s.screenImg} draggable={false} />
                <span className={s.screenShade} style={{ opacity: isActive ? 0 : 0.5 }} />
              </span>
            </motion.button>
          );
        })}
      </motion.div>

      <div className={s.active} aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div key={cur.slug} className={s.activeInner} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }}>
            <p className={s.activeLine}>{cur.line}</p>
            <div className={s.chips}>{cur.tech.map(t => <Chip key={t}>{t}</Chip>)}</div>
            <Button href={`/work/${cur.slug}`} kind="cream" className={s.smBtn}>Open the case study</Button>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
