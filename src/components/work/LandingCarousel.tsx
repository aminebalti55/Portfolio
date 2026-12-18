"use client";

import { useEffect, useRef, useState, type ReactNode, type PointerEvent } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import s from "./case.module.css";

type Slide = { src: string; alt: string };

/* Landing page sections in a sideways strip: swipe, drag, arrow keys or the two buttons. */
export function LandingCarousel({ slides, label, head }: { slides: Slide[]; label: string; head: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const step = (el: HTMLDivElement) => {
    const first = el.firstElementChild as HTMLElement | null;
    return first ? first.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0") : el.clientWidth;
  };
  const smooth = (): ScrollBehavior => (window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth");

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (el) el.scrollBy({ left: dir * step(el), behavior: smooth() });
  };

  // mouse drag; touch and trackpads already scroll natively
  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const el = e.currentTarget;
    drag.current = { x: e.clientX, left: el.scrollLeft, moved: false };
    el.setPointerCapture(e.pointerId);
    el.dataset.dragging = "true";
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 3) d.moved = true;
    e.currentTarget.scrollLeft = d.left - dx;
  };
  const onUp = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    const el = e.currentTarget;
    const size = step(el);
    const dx = e.clientX - d.x;
    const from = Math.round(d.left / size);
    const to = Math.abs(dx) > size * 0.12 ? from + (dx < 0 ? 1 : -1) : from;
    el.scrollTo({ left: Math.max(0, to) * size, behavior: smooth() });
    window.setTimeout(() => delete el.dataset.dragging, 450);
  };

  return (
    <div className={s.gallery}>
      <div className={s.galleryHead}>
        {head}
        <div className={s.galleryArrows}>
          <button type="button" onClick={() => go(-1)} disabled={edge.start} aria-label="Previous section"><ArrowLeft size={20} /></button>
          <button type="button" onClick={() => go(1)} disabled={edge.end} className={s.galleryHot} aria-label="Next section"><ArrowRight size={20} /></button>
        </div>
      </div>
      <div
        ref={track}
        className={s.galleryTrack}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label={label}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        {slides.map((sl, i) => (
          <div key={sl.src} className={s.gallerySlide} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${slides.length}`}>
            <Image src={sl.src} alt={sl.alt} fill sizes="(max-width: 900px) 86vw, 1000px" quality={90} priority={i === 0} draggable={false} className={s.cover} />
          </div>
        ))}
      </div>
    </div>
  );
}
