"use client";

import { useState, type FormEvent } from "react";
import { Link } from "next-view-transitions";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { socials } from "@/lib/content";
import { cardFor } from "@/lib/work";
import { GlowTop } from "@/components/site/GlowTop";
import { Reveal } from "@/components/site/Reveal";
import { ArrowDot } from "@/components/site/ui";
import { ProjectCard } from "@/components/work/WorkPage";
import s from "./hire.module.css";

const facts = [
  ["Based in", "Tunis, GMT+1"],
  ["Hours", "Overlap with Europe and the US"],
  ["Languages", "English, French, Arabic"],
];

const teams = [
  { name: "Onlined", src: "/images/2026/onlined.svg", h: 34 },
  { name: "Compass Solutions", src: "/images/projects/brand-2026/compass-white.svg", h: 40 },
  { name: "FEV", src: "/images/projects/brand-2026/fev.svg", h: 40 },
  { name: "InvoiceBirds", src: "/images/projects/brand-2026/invoicebirds.svg", h: 34 },
  { name: "RHIS Solutions", src: "/images/projects/brand-2026/rhis.png", h: 32 },
];

const faq = [
  { q: "What do we cover on the first call?", a: "Twenty minutes on what you’re building, what exists today and what’s in the way. By the end we both know if I can help, and what the next step is." },
  { q: "How do scope and cost get decided?", a: "We go through what matters most, what can wait and how you like to work. Before any building starts you get a written plan with the scope and the cost. You don’t need a full spec to start that talk." },
  { q: "How do I follow the work?", a: "You see working software, not slides. We agree on a rhythm for demos and short written updates, so you can try what’s built and steer what comes next." },
  { q: "Can you join a team we already have?", a: "Yes. I can own one part of the product and work next to your designers and engineers, or lead the build with a founder who has no team yet." },
  { q: "What do we keep at the end?", a: "Everything. The code, the product and the accounts stay yours, along with the decisions written down, so the next engineer can pick it up." },
];

export function Hire() {
  const [name, setName] = useState("");
  const [brief, setBrief] = useState("");
  const [timing, setTiming] = useState("");

  function openDraft(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const body = ["Hi Amine,", "", `I'm ${name.trim()}.`, "", brief.trim(), "", timing.trim() ? `Timing: ${timing.trim()}` : "", "Let’s talk about the next step."]
      .filter((line, i, all) => line || all[i - 1] !== "")
      .join("\n");
    window.location.href = `mailto:${socials.email}?subject=${encodeURIComponent("Let’s work together")}&body=${encodeURIComponent(body)}`;
  }

  return (
    <main className={s.page}>
      <GlowTop />
      <section className={`wrap ${s.hero}`}>
        <div className={s.left}>
          <motion.h1 initial={{ opacity: 0, y: 36 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}>
            Have a product<br />to build?<br /><span>Start here.</span>
          </motion.h1>
          <motion.p className={s.lede} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.1, ease: [0.2, 0.8, 0.2, 1] }}>
            I’m Amine, a product engineer. Tell me where things stand and I’ll come back with questions and a plan.
          </motion.p>
          <dl className={s.facts}>
            {facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </div>

        <motion.form onSubmit={openDraft} className={`${s.form} glass`} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.15, ease: [0.2, 0.8, 0.2, 1] }}>
          <h2>Tell me about it</h2>
          <label>
            <span>Your name</span>
            <input required autoComplete="name" value={name} onChange={e => setName(e.target.value)} placeholder="First and last name" />
          </label>
          <label>
            <span>What are you building?</span>
            <textarea required rows={4} value={brief} onChange={e => setBrief(e.target.value)} placeholder="The product, where it stands today, and what’s in the way" />
          </label>
          <label>
            <span>When do you need it? (optional)</span>
            <input value={timing} onChange={e => setTiming(e.target.value)} placeholder="A date, a launch, or “no rush”" />
          </label>
          <button type="submit" className={s.submit}>
            Open the email draft <ArrowDot size={48} />
          </button>
          <p className={s.fine}>This opens your email app with the message ready to send to {socials.email}.</p>
        </motion.form>
      </section>

      <section className={`wrap ${s.teams}`} aria-label="Teams I’ve built for">
        <p>Teams I’ve built for</p>
        <ul>
          {teams.map((t, i) => (
            <Reveal as="li" key={t.name} delay={i * 0.06}>
              <img src={t.src} alt={t.name} style={{ height: t.h }} />
            </Reveal>
          ))}
        </ul>
      </section>

      <section className={`wrap ${s.faq}`} aria-labelledby="faq-heading">
        <div>
          <h2 id="faq-heading" className="h2">Good to know<br />before we talk</h2>
          <p className={s.small}>Five things people ask me first.</p>
        </div>
        <div className={s.qs}>
          {faq.map((f, i) => (
            <details key={f.q} open={i === 0 || undefined} name="faq">
              <summary>{f.q}<Plus size={22} aria-hidden="true" /></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className={`wrap ${s.recent}`} aria-labelledby="recent-heading">
        <div className={s.recentHead}>
          <h2 id="recent-heading" className="h2">Recent work</h2>
          <Link href="/work" className={s.all}>See all projects <ArrowDot size={44} tone="soft" /></Link>
        </div>
        <div className={s.recentRow}>
          <Reveal className={s.cell}><ProjectCard c={{ ...cardFor("compass"), image: "/images/projects/compass/app-2026/cover-brand.webp" }} /></Reveal>
          <Reveal delay={0.1} className={s.cell}><ProjectCard c={{ ...cardFor("invoicebirds"), image: "/images/projects/invoicebirds/app-2026/cover-brand.webp" }} /></Reveal>
        </div>
      </section>
    </main>
  );
}
