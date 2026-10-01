"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent, type CSSProperties } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import styles from "./ExperienceStory.module.css";
import { PhotographicAsset } from "./PhotographicAsset";

const roles = [
  { slug: "compass", company: "Compass Solutions", role: "Software Engineer", period: "2026 — present", year: "2026", logo: "compass-white.svg", title: "Making fleet operations feel connected.", intro: "A live operations platform for the people keeping fleets moving. My work connects the day-to-day workflows with the data behind each vehicle.", contributions: ["GPS telemetry, vehicle management, alerts, and reporting.", "Partner tooling and access across organizations.", "An AI assistant grounded in operational data."] },
  { slug: "fledem", company: "FEV Software GmbH", role: "Full-stack contractor", period: "Sep 2025 — Jan 2026", year: "2025", logo: "fev.svg", title: "Turning complex telemetry into usable tools.", intro: "Inside FEV’s FLEDEM platform, I worked across a large React and ASP.NET Core codebase to make analysis workflows clearer for fleet engineers.", contributions: ["In-platform script authoring and CAN-signal mapping.", "Consistent configuration and calibration workflows.", "Reusable access patterns, tests, and handover documentation."] },
  { slug: "invoicebirds", company: "InvoiceBirds", role: "Full-stack contractor", period: "Feb — Sep 2025", year: "2025", logo: "invoicebirds.svg", title: "Bringing the business side into one place.", intro: "A billing workspace for freelancers and small businesses. I worked on the connected flows between creating a document, getting paid, and understanding the numbers.", contributions: ["Document creation and the invoice lifecycle.", "Connected payments, clients, and expense workflows.", "Reporting and the operational details between them."] },
  { slug: "easyrhis", company: "RHIS Solutions", role: "Full-stack engineer", period: "2024", year: "2024", logo: "rhis.png", title: "One platform. Many ways of working.", intro: "Multi-brand workforce software for franchise networks. My work spanned Angular and Spring Boot, with each employer’s configuration carried through the experience.", contributions: ["Employee records, schedules, and requests.", "Document workflows and permission-aware interfaces.", "Brand-specific configuration across employer workspaces."] },
];

function CareerStep({ index, active, select, onKeyDown, buttonRef }: { index: number; active: boolean; select: () => void; onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => void; buttonRef: (node: HTMLButtonElement | null) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 65%"] });
  const x = useTransform(scrollYProgress, [0, 1], [65 + index * 15, 0]);
  const item = roles[index];
  return <div ref={ref} className={styles.step} style={{ "--step": index } as CSSProperties}>
    <motion.button ref={buttonRef} style={{ x: reduced ? 0 : x }} id={`experience-${item.slug}`} role="tab" aria-selected={active} aria-controls="experience-story" tabIndex={active ? 0 : -1} className={styles.team} onClick={select} onKeyDown={onKeyDown}>
      <span className={styles.teamName}>{item.company}</span><span className={styles.teamDate}>{item.period}</span><span className={styles.teamArrow} aria-hidden="true"><ArrowDown size={22} /></span>
    </motion.button>
  </div>;
}

export function ExperienceStory() {
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const reduced = useReducedMotion();
  useEffect(() => {
    const fromHash = () => { const index = roles.findIndex(role => `#experience-${role.slug}` === window.location.hash); if (index >= 0) setActive(index); };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);
  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (index + 1) % roles.length;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = (index + roles.length - 1) % roles.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = roles.length - 1;
    else return;
    event.preventDefault();
    setActive(next);
    buttons.current[next]?.focus();
  }
  const item = roles[active];
  return <section className={styles.section} id="about" aria-labelledby="experience-title">
    <header className={styles.heading}>
      <p className={styles.eyebrow}>Good people. Interesting problems.</p>
      <div className={styles.headingComposition}>
        <h2 id="experience-title">A few great teams.<br />A lot built <em>together.</em></h2>
        <PhotographicAsset className={styles.teamArtwork} src="/images/brand/generated/team-pencil-hands-v1.webp" width={1536} height={1024} sizes="(max-width: 700px) 75vw, 33vw" />
      </div>
      <div className={styles.headingNote}><p>From workforce tools to fleet operations,<br />these are the teams I’ve been part of.</p><span>Choose a team. I’ll show you my part. <ArrowDown size={18} /></span></div>
    </header>
    <div className={styles.journey} role="tablist" aria-label="Teams I have worked with" aria-orientation="vertical">
      {roles.map((role, index) => <CareerStep key={role.slug} index={index} active={index === active} select={() => setActive(index)} onKeyDown={event => navigate(event, index)} buttonRef={node => { buttons.current[index] = node; }} />)}
    </div>
    <div className={styles.story} id="experience-story" role="tabpanel" aria-labelledby={`experience-${item.slug}`} tabIndex={0}>
      <motion.div key={item.slug} className={styles.storyInner} initial={reduced ? false : { y: 10 }} animate={{ y: 0 }} transition={{ duration: .35, ease: "easeOut" }}>
        <div className={styles.identity}><div className={styles.logo} data-company={item.slug}><Image src={`/images/projects/brand-2026/${item.logo}`} alt={`${item.company} logo`} width={155} height={52} /></div><strong>{item.role}</strong><span>{item.period}</span><Link href={`/work/${item.slug}`} aria-label={`Explore my work at ${item.company}`}>See the project <ArrowUpRight size={19} /></Link></div>
        <div className={styles.storyCopy}><h3>{item.title}</h3><p>{item.intro}</p></div>
        <div className={styles.contributions}><p>A few things I worked on</p><ul>{item.contributions.map(contribution => <li key={contribution}>{contribution}</li>)}</ul></div>
      </motion.div>
    </div>
    <p className={styles.signoff}>And maybe, your team next. <a href="#contact">Let’s talk <ArrowUpRight size={18} /></a></p>
  </section>;
}
