"use client";

import type { ReactNode } from "react";
import { MotionConfig, motion } from "framer-motion";

type Props = { children: ReactNode; delay?: number; y?: number; className?: string; as?: "div" | "li" | "article" };

/** Fades and lifts content once as it scrolls into view. */
export function Reveal({ children, delay = 0, y = 28, className, as = "div" }: Props) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, delay, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </M>
  );
}

/** Honour the visitor's reduced-motion setting for every framer animation. */
export function MotionRoot({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
