"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Expand, X, ArrowUpRight } from "lucide-react";
import dimensions from "@/lib/case-image-dimensions.json";
import styles from "./CaseStudy.module.css";

export function CaseImage({ src, alt, priority = false, portrait = false }: { src: string; alt: string; priority?: boolean; portrait?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const size = (dimensions as Record<string, { width: number; height: number }>)[src] ?? { width: 1440, height: 900 };
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [open]);
  const close = () => { dialog.current?.close(); setOpen(false); };
  return <div className={styles.imageViewer} data-portrait={portrait || undefined}>
    <button className={styles.imageButton} type="button" aria-label={`Enlarge image: ${alt}`} onClick={() => { setOpen(true); dialog.current?.showModal(); }}>
      <Image src={src} alt={alt} width={size.width} height={size.height} priority={priority} sizes={portrait ? "(max-width: 480px) 85vw, 390px" : "94vw"} />
      <span className={styles.enlarge}><Expand size={17} /> Enlarge screen</span>
    </button>
    <dialog ref={dialog} className={styles.dialog} aria-label={alt} onCancel={() => setOpen(false)} onClick={event => { if (event.target === event.currentTarget) close(); }}>
      <div className={styles.dialogBar}><p>{alt}</p><a href={src} target="_blank" rel="noreferrer">Full size <ArrowUpRight size={16} /></a><button type="button" autoFocus aria-label="Close image" onClick={close}><X size={23} /></button></div>
      {open && <div className={styles.dialogImage}><Image src={src} alt={alt} width={size.width} height={size.height} sizes="100vw" unoptimized /></div>}
    </dialog>
  </div>;
}
