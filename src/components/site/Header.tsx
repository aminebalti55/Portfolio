"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Link } from "next-view-transitions";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { socials } from "@/lib/content";
import { Brand, Button, GithubIcon, LinkedinIcon } from "./ui";
import { GlowTop } from "./GlowTop";
import { navLinks } from "./nav";
import s from "./site.module.css";

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Hide on scroll down, show on scroll up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 240 && y > last);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href.startsWith("/#") ? false : path === href || path.startsWith(href + "/"));

  return (
    <>
      <header className={`${s.header} ${hidden && !open ? s.headerHidden : ""} ${scrolled ? s.headerScrolled : ""}`}>
        <Brand className="header-brand" />
        <nav className={`${s.navPill} glass`} aria-label="Main">
          {navLinks.map(l => (
            <Link key={l.href} href={l.href} className={isActive(l.href) ? s.navActive : undefined} aria-current={isActive(l.href) ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>
        <Button href="/hire" kind="nav" className={s.navCta}>Start a project</Button>
        <button className={`${s.menuBtn} glass`} onClick={() => setOpen(true)} aria-expanded={open} aria-controls="site-menu">
          Menu
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            className={s.menu}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            onClick={e => (e.target as HTMLElement).closest("a") && setOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <GlowTop />
            <div className={s.menuTop}>
              <Brand />
              <button className={`${s.menuBtn} ${s.menuClose} glass`} onClick={() => setOpen(false)}>Close</button>
            </div>
            <nav className={s.menuLinks} aria-label="Menu">
              {navLinks.map((l, i) => (
                <motion.div key={l.href} initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.06 + i * 0.06, duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}>
                  <Link href={l.href}>
                    <span>{l.label}</span>
                    <i className={i === 0 ? s.menuDotHot : s.menuDot} aria-hidden="true"><ArrowUpRight size={16} strokeWidth={2.2} /></i>
                  </Link>
                </motion.div>
              ))}
            </nav>
            <motion.div className={s.menuFoot} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.32, duration: 0.5 }}>
              <Button href={socials.calendly} className={s.full}>Book a 20-minute call</Button>
              <div className={s.contactRow}>
                <a href={`mailto:${socials.email}`}>{socials.email}</a>
                <a href={socials.linkedin} target="_blank" rel="noreferrer"><LinkedinIcon />LinkedIn</a>
                <a href={socials.github} target="_blank" rel="noreferrer"><GithubIcon />GitHub</a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
