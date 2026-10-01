"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import styles from "./PhotographicAsset.module.css";

export function PhotographicAsset({ src, width, height, className, sizes }: {
  src: string; width: number; height: number; className?: string; sizes: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [18, -18]);
  return <div ref={ref} className={`${styles.asset} ${className ?? ""}`} aria-hidden="true">
    <motion.div className={styles.image} style={{ y: reduced ? 0 : y }}>
      <Image src={src} alt="" width={width} height={height} sizes={sizes} />
    </motion.div>
  </div>;
}
