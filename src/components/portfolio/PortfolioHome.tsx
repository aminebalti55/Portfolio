import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Hero } from "@/components/sections/Hero";
import { LogoCloud } from "@/components/sections/LogoCloud";
import { projects } from "@/lib/projects";
import { socials } from "@/lib/content";
import { ProjectShowcase } from "./ProjectShowcase";
import { PersonalSignature } from "./PersonalSignature";
import { DeliveryStory } from "./DeliveryStory";
import { ExperienceStory } from "./ExperienceStory";
import { WritingNotes } from "./WritingNotes";
import { PhotographicAsset } from "./PhotographicAsset";
import styles from "./PortfolioHome.module.css";

export function PortfolioHome() {
  return (
    <main className="portfolio-home">
      <Hero />
      <LogoCloud />
      <div className={styles.page}>
        <section className={`${styles.section} ${styles.workSection}`} id="work" aria-labelledby="work-title">
          <div className={styles.workHeading}>
            <div className={styles.workHeadingMeta}><span>SELECTED WORK</span><span>2024 — 2026</span></div>
            <div className={styles.workHeadingBody}>
              <div className={styles.workHeadingCopy}><h2 id="work-title">Built to work.<br /><span>Made to stand out.</span></h2><p>From first sketch to shipped product. Explore the thinking, the build, and the details that make each one different.</p></div>
              <PhotographicAsset className={styles.workArtwork} src="/images/brand/generated/work-detail-hand-v1.webp" width={1280} height={1280} sizes="(max-width: 700px) 48vw, 27vw" />
            </div>
          </div>
          <ProjectShowcase />
          <div className={styles.workFooter}><p>There&apos;s more under the hood.</p><Link href="/work" className={styles.outlineButton}>Explore all {projects.length} projects <ArrowUpRight size={18} /></Link></div>
        </section>

        <ExperienceStory />

        <PersonalSignature />
        <DeliveryStory />

        <WritingNotes />

      </div>
      <section className={`contact-section ${styles.contactSection}`} id="contact">
        <div className="contact-section__copy">
          <p className="kicker">Senior contract availability</p>
          <h2>Bring me the complicated part.</h2>
          <p className="contact-section__lede">
            Need senior ownership across product, architecture, and delivery?
            Send the brief or book a focused 20-minute call. We&apos;ll leave with a clear next step.
          </p>
          <div className="contact-section__actions">
            <a className="contact-section__primary" href={socials.calendly} target="_blank" rel="noreferrer">
              <span>Book a 20-minute call</span>
              <strong aria-hidden="true">↗</strong>
            </a>
            <a className="contact-section__email" href={`mailto:${socials.email}`}>
              <span>Email Mohamed</span>
              <strong>{socials.email}</strong>
            </a>
          </div>
          <div className="contact-section__scope" aria-label="Engagement strengths">
            <span>Product judgment</span>
            <span>System design</span>
            <span>Production delivery</span>
          </div>
        </div>

        <figure className={`contact-section__asset ${styles.contactArtwork}`}>
          <div className="contact-section__asset-meta">
            <span>Direct line</span>
            <span>One engineer · end to end</span>
          </div>
          <PhotographicAsset src="/images/brand/generated/contact-call-hand-v1.webp" width={1536} height={1024} sizes="(min-width: 900px) 48vw, 90vw" />
          <figcaption>
            <strong>Talk to the engineer doing the work.</strong>
            <span>No sales layer. No hand-offs.</span>
          </figcaption>
        </figure>
      </section>

      <div className={styles.page}>
        <footer className={styles.footer}><Link href="/" className={styles.footerBrand}>Amine<span>.</span></Link><p>Built with care in Tunis. © {new Date().getFullYear()}</p><div><a href={socials.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a><a href={socials.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a><a href={`mailto:${socials.email}`}>Email <ArrowUpRight size={14} /></a></div></footer>
      </div>
    </main>
  );
}
