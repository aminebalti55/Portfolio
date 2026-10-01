"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Car } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { projects } from "@/lib/projects";
import styles from "./ProjectShowcase.module.css";

const showcase = [
  { slug: "compass", name: "Compass Solutions", logo: "/images/projects/brand-2026/compass-white.svg", headline: ["Your fleet.", "One clear view."], category: "Fleet operations & AI", description: "Live tracking, operational workflows, and an assistant connected to fleet data.", role: "Full-stack engineering", cover: "/images/projects/covers/campaign-2026/compass-v1.png", year: "2026 — ongoing" },
  { slug: "invoicebirds", name: "InvoiceBirds", logo: "/images/projects/brand-2026/invoicebirds.svg", headline: ["From first quote", "to paid invoice."], category: "Invoicing & business workflows", description: "Documents, payments, expenses, and reporting. One connected workspace.", role: "SaaS development", cover: "/images/projects/covers/campaign-2026/invoicebirds-v1.png", year: "2025" },
  { slug: "easyrhis", name: "RHIS Solutions", logo: "/images/projects/brand-2026/rhis.png", headline: ["Built around", "your people."], category: "EasyRHIS · Workforce operations", description: "Multi-brand employee, scheduling, and payroll workflows for franchise networks.", role: "Multi-tenant architecture", cover: "/images/projects/covers/campaign-2026/easyrhis-v1.png", year: "2024" },
  { slug: "autoally", name: "AutoAlly", logo: null, headline: ["The next car.", "With confidence."], category: "Verified vehicle marketplace", description: "Seller verification, protected payments, and the journey from listing to delivery.", role: "Marketplace development", cover: "/images/projects/covers/campaign-2026/autoally-v1.png", year: "2025" },
  { slug: "fallen-throne", name: "Fallen Throne", logo: "/images/projects/fallen-throne/generated/fallen-throne-wordmark.avif", headline: ["A side project.", "A whole kingdom."], category: "Independent product experiment", description: "A live bidding leaderboard, a pixel-art world, and real payments behind the crown.", role: "Independent build", cover: "/images/projects/fallen-throne/generated/throne-room-hero.avif", year: "2026" },
];

function ProjectPanel({ project, index, progress, animated }: { project: (typeof showcase)[number]; index: number; progress: MotionValue<number>; animated: boolean }) {
  const technologies = (projects.find(item => item.slug === project.slug)?.tech ?? []).filter(tech => !["Real-time map", "AI assistant", "RBAC", "KYC · Escrow · Twilio APIs"].includes(tech));
  const scale = useTransform(progress, [index / showcase.length, 1], [1, 1 - (showcase.length - index - 1) * .018]);
  const shade = useTransform(progress, [index / showcase.length, Math.min(1, (index + 1.4) / showcase.length)], [0, index === showcase.length - 1 ? 0 : .22]);

  return <motion.article className={styles.panel} data-project={project.slug} style={{ top: 110 + index * 9, zIndex: index + 1, scale: animated ? scale : 1 }}>
    <Link href={`/work/${project.slug}`} className={`${styles.card} ${styles[project.slug]}`} aria-label={`Explore ${project.name} project`}>
      <div className={styles.brand}>
        {project.logo ? <Image src={project.logo} alt="" width={190} height={52} className={styles.logo} /> : <span className={styles.wordmark}><Car size={24} />AutoAlly</span>}
        <span className={styles.number}>0{index + 1}<i />05</span>
      </div>
      <div className={styles.artwork}>
        <Image src={project.cover} alt={`${project.name} — ${project.category}`} fill sizes="(max-width: 700px) 100vw, (max-width: 1440px) 65vw, 850px" className={styles.detail} />
      </div>
      <div className={styles.copy}>
        <span className={styles.category}>{project.category}</span>
        <h3>{project.headline[0]}<br />{project.headline[1]}</h3>
        <p>{project.description}</p>
        <ul className={styles.techList} aria-label="Built with">{technologies.map(tech => <li key={tech}>{tech}</li>)}</ul>
      </div>
      <div className={styles.footer}><span>{project.year}</span><span className={styles.action}>Explore project <ArrowUpRight size={19} /></span></div>
      <motion.div className={styles.shade} style={{ opacity: animated ? shade : 0 }} />
    </Link>
  </motion.article>;
}

export function ProjectShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(min-width: 800px) and (min-height: 700px)");
    const update = () => setDesktop(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 120px", "end end"] });
  const animated = desktop && !reducedMotion;
  return <div className={styles.stack} ref={ref} data-animated={animated}>{showcase.map((project, index) => <ProjectPanel key={project.slug} project={project} index={index} progress={scrollYProgress} animated={animated} />)}</div>;
}
