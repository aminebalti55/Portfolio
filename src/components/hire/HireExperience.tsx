"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, Plus, Globe2, MessageCircle, Mail } from "lucide-react";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { socials } from "@/lib/content";
import styles from "./HireExperience.module.css";

const questions = [
  { title: "What happens on the first call?", answer: "We talk through what you’re building, what’s already there, and what’s getting in the way. We’ll use those 20 minutes to see whether I can help and agree on a useful next step." },
  { title: "How do we agree on scope and cost?", answer: "The shape of the engagement follows the work. We’ll discuss priorities, constraints, scope, and the working arrangement before implementation starts. You don’t need a perfect specification to begin that conversation." },
  { title: "How will I see progress?", answer: "Through working software and direct conversations. We’ll agree on a rhythm for demos, feedback, and written updates so you can try the important parts and help shape what comes next." },
  { title: "Can you work with our existing team?", answer: "Yes. I work with founders and established product teams. I can own a defined part of the product while collaborating with your designers, engineers, and the people using it." },
  { title: "What stays with us after the release?", answer: "Your code and your product. The handover includes the implementation, documented decisions, and practical context for the next engineer or the next phase of work." },
];

export function HireExperience() {
  const [name, setName] = useState("");
  const [brief, setBrief] = useState("");
  const [timing, setTiming] = useState("");
  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = [`Hi Amine,`, "", `I'm ${name.trim()}.`, "", brief.trim(), "", timing.trim() ? `Timing: ${timing.trim()}` : "", "Let’s talk about the next step."].filter((line, index, lines) => line || lines[index - 1] !== "").join("\n");
    window.location.href = `mailto:${socials.email}?subject=${encodeURIComponent("Let’s work together")}&body=${encodeURIComponent(body)}`;
  }
  return <main className={styles.page}>
    <SiteHeader className={styles.navigation} />
    <div className={styles.container}>
      <header className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.status}><span /> Open to select projects</p>
          <h1>Let’s build<br />something<br /><span>useful.</span></h1>
          <p className={styles.lead}>I’m Amine, a product engineer. I help founders and teams turn the complicated part into software that works.</p>
          <div className={styles.actions}><a className={styles.primary} href="#project-brief">Tell me what you’re building <ArrowUpRight size={22} /></a><a className={styles.textLink} href={socials.calendly} target="_blank" rel="noreferrer">Or book a 20-minute call <ArrowUpRight size={17} /></a></div>
          <div className={styles.location}><Globe2 size={16} /><span>Based in Tunis. Working worldwide.</span></div>
        </div>
        <aside className={styles.introCard} aria-label="Your direct collaborator">
          <div className={styles.cardTop}><Image src="/mab-icon.svg" alt="" width={42} height={42} /><span>One conversation away.</span></div>
          <Image className={styles.phone} src="/images/brand/generated/contact-call-hand-v1.webp" alt="A hand lifting the receiver of a black desk phone" width={1536} height={1024} priority sizes="(max-width: 800px) 90vw, 43vw" />
          <div className={styles.cardBottom}><h2>You talk to me.<br />I do the building.</h2><p>From the first question<br />to the final detail.</p></div>
        </aside>
      </header>

      <div className={styles.trust}><p>A few teams I’ve built with</p><div><Image src="/images/projects/brand-2026/compass-white.svg" width={146} height={40} alt="Compass Solutions" /><Image src="/images/projects/brand-2026/fev.svg" width={95} height={40} alt="FEV" /><Image src="/images/projects/brand-2026/invoicebirds.svg" width={148} height={40} alt="InvoiceBirds" /><Image src="/images/projects/brand-2026/rhis.png" width={116} height={40} alt="RHIS Solutions" /></div></div>

      <section className={styles.workExamples} aria-labelledby="work-examples-heading">
        <header><p>Some of the work behind this conversation</p><h2 id="work-examples-heading">Live fleets.<br />Client invoices.<br /><span>The details in between.</span></h2></header>
        <div className={styles.exampleList}>
          <Link href="/work/compass"><Image src="/images/projects/compass/current-2026/overview.jpg" alt="Current Compass fleet operations dashboard" width={1440} height={1000} sizes="(max-width: 760px) 86vw, 30vw" /><div><span>Compass Solutions · Fleet operations</span><h3>A moving fleet has no pause button.</h3><p>Live vehicle data, alerts to investigate, maintenance to plan. I work across the interface and the systems that keep those decisions connected.</p><strong>Inside the project <ArrowUpRight size={19} /></strong></div></Link>
          <Link href="/work/invoicebirds"><Image src="/images/projects/invoicebirds/current-2026/builder.jpg" alt="Current InvoiceBirds document builder" width={1280} height={720} sizes="(max-width: 760px) 86vw, 30vw" /><div><span>InvoiceBirds · Business software</span><h3>The invoice is only one part of the job.</h3><p>Documents, clients, payments, and expenses need to agree. My work connected those workflows into a product people can use day to day.</p><strong>Inside the project <ArrowUpRight size={19} /></strong></div></Link>
        </div>
      </section>

      <section className={styles.relationship} aria-labelledby="relationship-heading">
        <div className={styles.relationshipIntro}><p>A little about working together</p><h2 id="relationship-heading">Good work starts<br />with a good<br /><span>conversation.</span></h2><p>Direct communication. Room to question the brief. Care for what happens after launch.</p><div className={styles.facts}><span><Globe2 size={18} />Tunis · GMT+1<br />EU + US overlap</span><span><MessageCircle size={18} />English · French<br />Arabic</span></div></div>
        <div className={styles.questions}>{questions.map((question, index) => <details key={question.title} open={index === 0 ? true : undefined}><summary>{question.title}<Plus size={22} aria-hidden="true" /></summary><p>{question.answer}</p></details>)}</div>
      </section>

      <section className={styles.briefSection} id="project-brief" aria-labelledby="brief-heading">
        <div className={styles.briefIntro}><p>Let’s find the first step</p><h2 id="brief-heading">It can start<br />with a few<br /><span>rough notes.</span></h2><p>An idea, a stuck workflow, or a link to what you’ve already built. Tell me a little about it.</p><a href={socials.calendly} target="_blank" rel="noreferrer">Prefer a conversation?<br /><strong>Book a 20-minute call <ArrowUpRight size={18} /></strong></a></div>
        <form className={styles.form} onSubmit={openDraft}>
          <div className={styles.formHeading}><Mail size={22} /><span>A note to Amine</span></div>
          <label htmlFor="brief-name">Your name<input id="brief-name" autoComplete="name" value={name} onChange={event => setName(event.target.value)} maxLength={80} required placeholder="What should I call you?" /></label>
          <label htmlFor="brief-message">What are you working on?<textarea id="brief-message" value={brief} onChange={event => setBrief(event.target.value)} rows={4} required minLength={10} maxLength={1500} placeholder="The idea, the problem, and where you’d like to get to…" /></label>
          <label htmlFor="brief-timing">Any timing in mind? <span>Optional</span><input id="brief-timing" value={timing} onChange={event => setTiming(event.target.value)} maxLength={120} placeholder="A target date, or just exploring" /></label>
          <button type="submit">Open email draft <ArrowUpRight size={22} /></button>
          <p className={styles.formNote}>Opens your email app with these notes. You review and send.</p>
          <a className={styles.directEmail} href={`mailto:${socials.email}`}>Or email {socials.email} <ArrowRight size={15} /></a>
        </form>
      </section>

      <footer className={styles.footer}><Link href="/" aria-label="Amine Balti home">Amine<span>.</span></Link><p>Built with care in Tunis. © {new Date().getFullYear()}</p><div><Link href="/work">Explore the work <ArrowUpRight size={15} /></Link><a href={socials.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15} /></a></div></footer>
    </div>
  </main>;
}
