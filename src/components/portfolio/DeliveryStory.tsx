"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import styles from "./DeliveryStory.module.css";

export function DeliveryStory() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], [35, -35]);
  const firstX = useTransform(scrollYProgress, [0, .45, 1], [36, 0, -12]);
  const secondX = useTransform(scrollYProgress, [0, .55, 1], [-36, 0, 12]);

  return (
    <section ref={ref} className={styles.section} id="services" aria-labelledby="approach-title">
      <div className={styles.inner}>
        <header className={styles.masthead}><span>A little about how I work</span><span>Thinking & making, together.</span></header>
        <div className={styles.composition}>
          <motion.div className={styles.artwork} style={{ y: reduced ? 0 : imageY }} aria-hidden="true">
            <Image src="/images/brand/generated/think-make-hands-v1.webp" alt="" width={1536} height={1024} sizes="(max-width: 700px) 100vw, 90vw" />
          </motion.div>
          <h2 id="approach-title" className={styles.title}>
            <motion.span className={styles.think} style={{ x: reduced ? 0 : firstX }}>I ask<br /><span className={styles.accent}>why.</span></motion.span>
            <motion.span className={styles.make} style={{ x: reduced ? 0 : secondX }}>Then make<br />it <span className={styles.accent}>work.</span></motion.span>
          </h2>
        </div>
        <div className={styles.about}>
          <p className={styles.statement}>One person.<br />Both sides of the product.</p>
          <div className={styles.letter}><p>I get involved before everything is figured out. I ask questions, work through the rough edges, and stay close to the build—from how it feels to how it runs.</p><p>I like that part. Turning something we’re still talking about into something you can actually use.</p><a href="#contact">Let’s figure it out <ArrowUpRight size={22} aria-hidden="true" /></a></div>
          <span className={styles.byline}>Amine Balti<br /><span>Product engineer · Tunis</span></span>
        </div>
      </div>
    </section>
  );
}
