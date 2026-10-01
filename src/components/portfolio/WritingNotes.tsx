"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import styles from "./WritingNotes.module.css";

const notes = [
  { category: "Architecture", title: "Multi-tenant SaaS, without the tangled permissions.", time: "8 min", href: "/blog/multi-tenant-saas-architecture" },
  { category: "Real-time systems", title: "What building live products taught me about SignalR.", time: "7 min", href: "/blog/scaling-websocket-signalr" },
  { category: "Delivery", title: "From an open-ended brief to working software.", time: "6 min", href: "/blog/development-workflow" },
];

export function WritingNotes() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [35, -25]);
  const rotate = useTransform(scrollYProgress, [0, 1], [5, -3]);

  return <section className={styles.section} id="notes" aria-labelledby="notes-title">
    <div className={styles.inner}>
      <div className={styles.masthead}><span>From the work, to the page.</span><span>A few things worth sharing.</span></div>
      <header ref={ref} className={styles.header}>
        <div className={styles.copy}>
          <h2 id="notes-title">A little of<br /><span>how I think.</span></h2>
          <p>Things I’ve learned by building.<br />Decisions I’ve thought through.<br />A few things I’d do differently.</p>
        </div>
        <motion.div className={styles.artwork} style={{ y: reduced ? 0 : y, rotate: reduced ? 0 : rotate }} aria-hidden="true">
          <Image src="/images/brand/generated/working-notes-hand-v1.webp" alt="" width={1254} height={1254} sizes="(max-width: 700px) 85vw, 45vw" />
        </motion.div>
      </header>
      <div className={styles.readingList}>
        <p className={styles.listLabel}>A few recent notes <span>Take your time.</span></p>
        {notes.map(note => <div key={note.href} className={styles.entry}>
          <Link href={note.href} className={styles.article}>
            <span className={styles.category}>{note.category}</span>
            <h3>{note.title}</h3>
            <span className={styles.readTime}>{note.time} read</span>
            <span className={styles.arrow}><ArrowUpRight size={26} aria-hidden="true" /></span>
          </Link>
        </div>)}
      </div>
      <p className={styles.signoff}>Always learning. Occasionally writing it down.</p>
    </div>
  </section>;
}
