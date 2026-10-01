import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { getCaseStudy } from "@/lib/case-studies";
import { projects } from "@/lib/projects";
import { person, SITE_URL } from "@/lib/site";
import { CaseImage } from "./CaseImage";
import styles from "./CaseStudy.module.css";

export function caseMetadata(slug: string): Metadata {
  const { project, hero, heroAlt } = getCaseStudy(slug);
  const title = `${project.title} — ${project.category} Case Study`;
  const description = project.description;
  return {
    title, description, alternates: { canonical: `/work/${slug}` },
    openGraph: { title, description, type: "article", url: `/work/${slug}`, images: [{ url: hero, alt: heroAlt }], authors: [person.name] },
    twitter: { card: "summary_large_image", title, description, images: [hero] },
  };
}

export function CaseStudy({ slug }: { slug: string }) {
  const story = getCaseStudy(slug);
  const { project } = story;
  const next = projects[(projects.findIndex(item => item.slug === slug) + 1) % projects.length];
  const structured = {
    "@context": "https://schema.org", "@graph": [
      { "@type": "Article", "@id": `${SITE_URL}/work/${slug}#case-study`, headline: `${project.title}: ${story.headline}`, description: project.description, image: `${SITE_URL}${story.hero}`, mainEntityOfPage: `${SITE_URL}/work/${slug}`, author: { "@type": "Person", name: person.name, url: SITE_URL }, about: { "@type": "SoftwareApplication", name: project.title, applicationCategory: "WebApplication", operatingSystem: "Web", ...(project.liveUrl ? { url: project.liveUrl } : {}) }, articleSection: project.category, inLanguage: "en", keywords: project.tech.join(", ") },
      { "@type": "BreadcrumbList", itemListElement: [ { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL }, { "@type": "ListItem", position: 2, name: "Work", item: `${SITE_URL}/work` }, { "@type": "ListItem", position: 3, name: project.title, item: `${SITE_URL}/work/${slug}` } ] },
    ],
  };
  return <main className={styles.page}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structured).replace(/</g, "\\u003c") }} />
    <SiteHeader className={styles.navigation} />
    <div className={styles.container}>
      <header className={styles.hero}>
        <div className={styles.topline}><Link href="/work"><ArrowLeft size={16} /> All projects</Link><span>{project.kind === "client" ? "Client work" : "Independent product"} <i /> {project.category}</span></div>
        <div className={styles.heroTitle}><h1>{project.title}</h1><div><p>{story.headline}</p>{project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer">Visit the product <ArrowUpRight size={18} /></a>}</div></div>
        <dl className={styles.facts}><div><dt>My role</dt><dd>{story.role}</dd></div><div><dt>{project.client ? "Client" : "Built as"}</dt><dd>{project.client ?? "Independent product"}</dd></div><div><dt>Engagement</dt><dd>{project.year}</dd></div><div><dt>Location</dt><dd>{project.region}</dd></div></dl>
      </header>
      <div className={styles.heroScreen}><CaseImage src={story.hero} alt={story.heroAlt} priority /><div className={styles.screenFoot}><span>{slug === "fledem" ? "Illustrative project visual" : "Inside the product"}</span><span>{project.title} <ArrowUpRight size={15} /></span></div></div>
      <nav className={styles.sectionNav} aria-label="Case study sections"><a href="#overview">The context</a><a href="#product">Inside the product</a><a href="#engineering">The engineering</a><a href="#delivery">What I delivered</a></nav>
      <section id="overview" className={styles.overview} aria-labelledby="overview-heading"><div><p className={styles.kicker}>The context</p><h2 id="overview-heading">What needed<br />to work.</h2></div><div className={styles.overviewCopy}>{story.intro.map(paragraph => <p key={paragraph}>{paragraph}</p>)}<div className={styles.contribution}><span>My contribution</span><p>{story.contribution}</p></div></div></section>
      <section id="product" className={styles.product} aria-labelledby="product-heading"><header className={styles.productHeading}><div><p className={styles.kicker}>Inside {project.title}</p><h2 id="product-heading">Explore the product.</h2></div><p>{slug === "fledem" ? "A closer look at the workflows I contributed to." : "The key workflows, up close."}</p></header>
        {story.note && <p className={styles.captureNote}>{story.note}</p>}
        <nav className={styles.featureIndex} aria-label="Product features">{story.chapters.map(chapter => <a key={chapter.id} href={`#${chapter.id}`}>{chapter.label}<ArrowUpRight size={15} /></a>)}</nav>
        <div className={styles.chapters}>{story.chapters.map((chapter, index) => <article key={chapter.id} id={chapter.id} data-portrait={chapter.portrait || undefined} className={`${styles.chapter} ${!chapter.image ? styles.textChapter : ""}`}>
          <header className={styles.chapterCopy}><div><span className={styles.chapterNumber}><b>{String(index + 1).padStart(2, "0")}</b>{chapter.label}</span><h3>{chapter.title}</h3></div><p>{chapter.body}</p></header>
          {chapter.image && <figure className={styles.media}><figcaption><span>{project.title}</span><strong>{chapter.label}</strong></figcaption><div className={styles.screenStage}><CaseImage src={chapter.image} alt={chapter.alt ?? chapter.title} portrait={chapter.portrait} /></div></figure>}
          <div className={styles.chapterDetail}><span>The thinking behind it</span><p>{chapter.detail}</p></div>
        </article>)}</div>
      </section>
      <section id="engineering" className={styles.engineering} aria-labelledby="engineering-heading"><div className={styles.engineeringIntro}><p className={styles.kicker}>Behind the interface</p><h2 id="engineering-heading">The decisions<br />underneath.</h2><ul className={styles.tech} aria-label="Technology stack">{project.tech.map(tech => <li key={tech}>{tech}</li>)}</ul></div><div className={styles.decisions}>{story.decisions.map(decision => <article key={decision.title}><h3>{decision.title}</h3><p>{decision.body}</p></article>)}</div></section>
      <section id="delivery" className={styles.delivery} aria-labelledby="delivery-heading"><div><p className={styles.kicker}>My work on {project.title}</p><h2 id="delivery-heading">Built into<br />the product.</h2></div><ul>{story.delivered.map(item => <li key={item}><Check size={21} />{item}</li>)}</ul></section>
      <section className={styles.next}><Link href={`/work/${next.slug}`}><span>Next project <ArrowRight size={23} /></span><h2>{next.title}</h2><p>{next.category}</p></Link><div><p>Have a product<br />that needs this kind of care?</p><Link href="/hire">Let’s talk about it <ArrowUpRight size={20} /></Link></div></section>
      <footer className={styles.footer}><Link href="/">Amine<span>.</span></Link><p>Product thinking. Hands-on engineering.</p><Link href="/work">Back to all work <ArrowUpRight size={16} /></Link></footer>
    </div>
  </main>;
}
