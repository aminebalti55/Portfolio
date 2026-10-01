"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import styles from "./PortfolioHome.module.css";

const words = "The best products make complex things feel effortless.".split(" ");
function Word({ word, index, progress, reduced }: { word: string; index: number; progress: MotionValue<number>; reduced: boolean }) {
  const opacity = useTransform(progress, [index / (words.length + 2), (index + 1) / (words.length + 2)], [.2, 1]);
  return <motion.span style={{ opacity: reduced ? 1 : opacity }}>{word} </motion.span>;
}
export function ScrollStatement() {
  const target = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target, offset: ["start center", "end end"] });
  return <div className={styles.statementTrack} ref={target}><div className={styles.statementSticky}><div className={styles.statementMeta}><span>THE WAY I BUILD</span><Image src="/mab-icon.svg" alt="" width={64} height={64} /></div><p className={styles.statementText} aria-label={words.join(" ")}><span aria-hidden="true">{words.map((word, index) => <Word key={index} word={word} index={index} progress={scrollYProgress} reduced={Boolean(reduced)} />)}</span></p><div className={styles.statementFooter}><span>Thoughtful interfaces. Serious engineering.</span><ArrowDownRight size={32} /></div></div></div>;
}
