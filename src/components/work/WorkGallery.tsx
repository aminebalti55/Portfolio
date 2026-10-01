"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, Search, X } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { projects, type Project } from "@/lib/projects";
import { socials } from "@/lib/content";
import styles from "./WorkGallery.module.css";

type Cover = { image: string; logo?: string; name?: string; description: string; light?: boolean };
const covers: Record<string, Cover> = {
  compass: { image: "/images/projects/covers/campaign-2026/compass-v1.png", logo: "/images/projects/brand-2026/compass-white.svg", description: "Fleet tracking, daily operations, and AI. Connected in one place." },
  invoicebirds: { image: "/images/projects/covers/campaign-2026/invoicebirds-v1.png", logo: "/images/projects/brand-2026/invoicebirds.svg", description: "From the first quote to the paid invoice—and everything between." },
  fledem: { image: "/images/projects/fledem/fledem-telemetry-cover-v1.png", logo: "/images/projects/brand-2026/fev.svg", description: "Turning vehicle telemetry into tools fleet engineers can work with." },
  easyrhis: { image: "/images/projects/covers/campaign-2026/easyrhis-v1.png", logo: "/images/projects/brand-2026/rhis.png", description: "People, schedules, and payroll across a multi-brand workforce." },
  autoally: { image: "/images/projects/covers/campaign-2026/autoally-v1.png", description: "A more confident way to buy and sell a used car." },
  romorquage: { image: "/images/projects/covers/gallery-2026/romorquage-v1.webp", name: "Mont Rapido", description: "Helping stranded drivers in Montréal get back on the road." },
  "fallen-throne": { image: "/images/projects/fallen-throne/generated/throne-room-hero.avif", logo: "/images/projects/fallen-throne/generated/fallen-throne-wordmark.avif", description: "A live bidding leaderboard. A pixel kingdom. One throne to claim." },
  pulse: { image: "/images/projects/covers/gallery-2026/pulse-v1.webp", description: "Twelve lead sources. One searchable opportunity inbox.", light: true },
  atlas: { image: "/images/projects/covers/gallery-2026/atlas-v1.webp", description: "A clearer picture of spending, savings, and what comes next." },
  cassandra: { image: "/images/projects/covers/gallery-2026/cassandra-v1.webp", description: "Keep the medical journey together. Go into appointments prepared.", light: true },
};
const filters = [{ value: "all", label: "All work" }, { value: "client", label: "Client projects" }, { value: "personal", label: "Independent builds" }] as const;
type Filter = typeof filters[number]["value"];
const nonTechnologies = ["Real-time map", "AI assistant", "RBAC", "KYC · Escrow · Twilio APIs"];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cover = covers[project.slug] ?? { image: project.image, description: project.description };
  const reduced = useReducedMotion();
  return <motion.article className={styles.project} initial={reduced ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .08 }} transition={{ duration: .45, delay: (index % 2) * .06 }}>
    <Link href={`/work/${project.slug}`} className={styles.card} aria-label={`Explore ${project.title} project`}>
      <div className={styles.cover} data-project={project.slug} data-light={cover.light || undefined}>
        <Image src={cover.image} alt="" fill sizes="(max-width: 700px) 94vw, (max-width: 1600px) 46vw, 740px" className={styles.coverImage} priority={index < 2} />
        <div className={styles.coverShade} />
        <div className={styles.brand}>{cover.logo ? <Image src={cover.logo} alt="" width={180} height={48} className={styles.logo} /> : <span>{cover.name ?? project.title}</span>}</div>
        <span className={styles.kind}>{project.kind === "client" ? "Client project" : "Independent build"}</span>
        <span className={styles.open} aria-hidden="true"><ArrowUpRight size={25} /></span>
      </div>
      <div className={styles.cardBody}>
        <div className={styles.cardMeta}><span>{project.category}</span><span>{project.year}</span></div>
        <h2>{project.title}<ArrowUpRight size={24} aria-hidden="true" /></h2>
        <p>{cover.description}</p>
        <ul className={styles.tech} aria-label={`${project.title} technologies`}>{project.tech.filter(tech => !nonTechnologies.includes(tech)).map(tech => <li key={tech}>{tech}</li>)}</ul>
      </div>
    </Link>
  </motion.article>;
}

export function WorkGallery() {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const search = query.trim().toLocaleLowerCase();
  const visible = projects.filter(project => (filter === "all" || project.kind === filter) && (!search || [project.title, project.client, project.category, project.description, ...project.tech].join(" ").toLocaleLowerCase().includes(search)));
  return <main className={styles.page}>
    <SiteHeader className={styles.navigation} />
    <div className={styles.container}>
      <header className={styles.intro}>
        <div><p className={styles.eyebrow}><span /> Design-minded. Built end to end.</p><h1>Made to<br /><span>be used.</span><sup>{String(projects.length).padStart(2, "0")}</sup></h1></div>
        <div className={styles.introAside}><p>Big platforms. Small details.<br />A collection of things I’ve helped<br className={styles.desktopBreak} /> bring into the world.</p><div className={styles.summary}><span><strong>{projects.filter(p => p.kind === "client").length}</strong> Client projects</span><i /><span><strong>{projects.filter(p => p.kind === "personal").length}</strong> Independent builds</span></div></div>
      </header>
      <section className={styles.collection} aria-label="Project gallery">
        <div className={styles.toolbar}>
          <div className={styles.filters} aria-label="Filter projects">{filters.map(item => <button type="button" key={item.value} aria-pressed={filter === item.value} onClick={() => setFilter(item.value)}>{item.label}<span>{item.value === "all" ? projects.length : projects.filter(p => p.kind === item.value).length}</span></button>)}</div>
          <div className={styles.search}><Search size={18} aria-hidden="true" /><input aria-label="Search projects or technologies" type="search" placeholder="Project or technology…" value={query} onChange={event => setQuery(event.target.value)} />{query && <button type="button" aria-label="Clear search" onClick={() => setQuery("")}><X size={17} /></button>}</div>
        </div>
        <div className={styles.collectionMeta}><p aria-live="polite" aria-atomic="true">{visible.length} {visible.length === 1 ? "project" : "projects"}{search ? ` matching “${query.trim()}”` : " to explore"}</p><span>The thinking. The build. The details.</span></div>
        <div className={styles.grid}>{visible.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}</div>
        {visible.length === 0 && <div className={styles.empty}><Search size={30} /><h2>No projects found.</h2><p>Try a name or a technology like React, Next.js, or PostgreSQL.</p><button type="button" onClick={() => { setFilter("all"); setQuery(""); }}>Show all projects <ArrowRight size={18} /></button></div>}
      </section>
      <section className={styles.invitation} aria-labelledby="work-contact-title">
        <div><p>Have something in mind?</p><h2 id="work-contact-title">Let’s make<br />the next one.</h2></div>
        <div className={styles.invitationAside}><p>Bring the idea, the challenge, or the thing that needs a fresh pair of eyes.</p><a href={socials.calendly} target="_blank" rel="noreferrer">Tell me about it <span><ArrowUpRight size={25} /></span></a><a className={styles.email} href={`mailto:${socials.email}`}>{socials.email}</a></div>
      </section>
      <footer className={styles.footer}><Link href="/" aria-label="Amine Balti home">Amine<span>.</span></Link><p>Built with care in Tunis. © {new Date().getFullYear()}</p><div><a href={socials.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a><a href={socials.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a></div></footer>
    </div>
  </main>;
}
