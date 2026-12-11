"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { socials } from "@/lib/content";
import { Button } from "./ui";
import s from "./site.module.css";

/** Closing call to action: three overlapping circles behind a giant outlined "Start". */
export function StartProject() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // The outer circles slide in toward the middle one as the section arrives.
  const left = useTransform(scrollYProgress, [0, 0.45], [-70, 0]);
  const right = useTransform(scrollYProgress, [0, 0.45], [70, 0]);
  const word = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section ref={ref} className={s.start} aria-labelledby="start-heading">
      <motion.p className={s.startWord} style={{ x: word }} aria-hidden="true">Start</motion.p>
      <div className={s.startStage}>
        <motion.div className={`${s.circle} ${s.circlePitch}`} style={{ x: left }}>
          <ArrowUpRight size={28} strokeWidth={2} aria-hidden="true" />
          <p>Tell me what you want to build. We start with one call.</p>
        </motion.div>
        <div className={`${s.circle} ${s.circleGlass}`}>
          <Image src="/images/2026/glass-discs.webp" alt="" fill sizes="400px" className={s.circleImg} />
        </div>
        <motion.div className={`${s.circle} ${s.circlePortrait}`} style={{ x: right }}>
          <Image src="/images/amine-portrait.png" alt="Med Amine Balti" fill sizes="400px" className={s.portraitImg} />
        </motion.div>
        <div className={s.startCopy}>
          <h2 id="start-heading">Start a project</h2>
          <Button href={socials.calendly}>Book a 20-minute call</Button>
        </div>
      </div>
      <p className={s.startEmail}>
        Or write to <a href={`mailto:${socials.email}`}>{socials.email}</a>
      </p>
    </section>
  );
}
