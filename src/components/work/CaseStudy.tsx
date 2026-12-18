import type { Metadata } from "next";
import Image from "next/image";
import { Link } from "next-view-transitions";
import { ArrowLeft, Check } from "lucide-react";
import { getCaseStudy } from "@/lib/case-studies";
import { cardFor, nextCard } from "@/lib/work";
import { person, SITE_URL } from "@/lib/site";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { StartProject } from "@/components/site/StartProject";
import { GlowTop } from "@/components/site/GlowTop";
import { Reveal } from "@/components/site/Reveal";
import { LandingCarousel } from "./LandingCarousel";
import { ArrowDot, Button, Icon } from "@/components/site/ui";
import s from "./case.module.css";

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

const decisionIcons = ["gauge", "stack", "chats-circle"];

export function CaseStudy({ slug }: { slug: string }) {
  const study = getCaseStudy(slug);
  const { project } = study;
  const card = cardFor(slug);
  const next = nextCard(slug);
  const nda = slug === "fledem";
  const plainHero = nda;
  const when = project.year.replace(" — Present", " to now").replace(" — ", " to ");
  const facts = [
    ["Role", study.role],
    ["When", when],
    ["Client", project.client ?? "My own product"],
    ["Where", project.region?.replace(" · ", ", ")],
    ["Stack", project.tech.slice(0, 4).join(", ")],
  ].filter(([, v]) => v) as [string, string][];
  const jump = [
    study.intro.length && ["problem", "The problem"],
    study.chapters.length && ["inside", "Inside the product"],
    study.decisions.length && ["built", "How it’s built"],
    study.delivered.length && ["delivered", "What I delivered"],
  ].filter(Boolean) as [string, string][];

  const structured = {
    "@context": "https://schema.org", "@graph": [
      { "@type": "Article", "@id": `${SITE_URL}/work/${slug}#case-study`, headline: `${project.title}: ${study.headline}`, description: project.description, image: `${SITE_URL}${study.hero}`, mainEntityOfPage: `${SITE_URL}/work/${slug}`, author: { "@type": "Person", name: person.name, url: SITE_URL }, about: { ...(slug === "qartia" ? { "@type": "WebSite" } : { "@type": "SoftwareApplication", applicationCategory: "WebApplication", operatingSystem: "Web" }), name: project.title, ...(project.liveUrl ? { url: project.liveUrl } : {}) }, articleSection: project.category, inLanguage: "en", keywords: project.tech.join(", ") },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE_URL }, { "@type": "ListItem", position: 2, name: "Work", item: `${SITE_URL}/work` }, { "@type": "ListItem", position: 3, name: project.title, item: `${SITE_URL}/work/${slug}` }] },
    ],
  };

  return (
    <>
      <Header />
      <main className={s.page}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structured).replace(/</g, "\\u003c") }} />
        <GlowTop />

        <section className={`wrap ${s.hero}`}>
          <div className={s.crumbs}>
            <Link href="/work" className={`${s.back} glass`}><ArrowLeft size={16} /> All projects</Link>
            <span>{card.own ? "My own product" : "Client work"}, {card.category.toLowerCase()}</span>
          </div>
          <h1 className={s.title}>{project.title}</h1>
          <div className={s.subRow}>
            <p className={s.sub}>{slug === "compass" ? study.headline : card.line}</p>
            {project.liveUrl && <Button href={project.liveUrl}>{/website|landing/i.test(project.category) ? "Visit the website" : "Visit the product"}</Button>}
          </div>
          <div className={`${s.heroShot} ${plainHero ? s.heroPlain : ""}`}>
            <Image src={study.hero} alt={study.heroAlt} fill priority sizes="(max-width: 900px) 100vw, 1344px" className={plainHero ? s.contain : s.cover} />
            {nda && <span className={s.nda}>Product screens are under NDA</span>}
          </div>
          <dl className={`${s.facts} glass`}>
            {facts.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
          {jump.length > 1 && (
            <nav className={`${s.jump} glass`} aria-label="On this page">
              {jump.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
            </nav>
          )}
        </section>

        {study.intro.length > 0 && (
          <section id="problem" className={`wrap ${s.split}`}>
            <Reveal><h2 className="h2">{study.problem ?? study.headline}</h2></Reveal>
            <Reveal delay={0.1} className={s.copy}>
              {study.intro.map(p => <p key={p}>{p}</p>)}
              {study.contribution && (
                <div className={s.part}>
                  <span>My part</span>
                  <p>{study.contribution}</p>
                </div>
              )}
            </Reveal>
          </section>
        )}

        {study.chapters.length > 0 && (
          <section id="inside" className={`wrap ${s.inside}`}>
            <div className={s.insideHead}>
              <h2 className="h2">Inside the product</h2>
              {study.note && <p className={s.note}>{study.note}</p>}
            </div>
            {study.chapters.map((c, i) => {
              if (c.gallery) {
                return (
                  <article key={c.id} className={s.chapter}>
                    <Reveal>
                      <LandingCarousel
                        slides={c.gallery}
                        label={c.title}
                        head={
                          <div className={`${s.chCopy} ${s.galleryCopy}`}>
                            <span className={s.label}>{c.label}</span>
                            <h3>{c.title}</h3>
                            <p>{c.body}</p>
                            {c.detail && <p>{c.detail}</p>}
                          </div>
                        }
                      />
                    </Reveal>
                  </article>
                );
              }
              const layout = !c.image ? s.chText : c.portrait ? s.chPortrait : i % 3 === 0 ? s.chFull : i % 3 === 1 ? s.chLeft : s.chRight;
              return (
                <article key={c.id} className={`${s.chapter} ${layout}`}>
                  {c.image && (
                    <Reveal className={s.shot}>
                      <Image src={c.image} alt={c.alt ?? ""} fill sizes="(max-width: 900px) 100vw, 1344px" quality={90} className={c.portrait ? s.contain : s.cover} />
                    </Reveal>
                  )}
                  <Reveal delay={0.08} className={s.chCopy}>
                    <span className={s.label}>{c.label}</span>
                    <h3>{c.title}</h3>
                    <p>{c.body}</p>
                    {c.detail && <p>{c.detail}</p>}
                  </Reveal>
                </article>
              );
            })}
          </section>
        )}

        {study.decisions.length > 0 && (
          <section id="built" className={`wrap ${s.split} ${s.built}`}>
            <div>
              <h2 className="h2">How it’s built</h2>
              <p className={s.small}>The engineering under the screens, and why.</p>
            </div>
            <ul className={s.decisions}>
              {study.decisions.map((d, i) => (
                <Reveal as="li" key={d.title} delay={i * 0.08}>
                  <span className={s.decIcon}><Icon name={decisionIcons[i % 3]} size={26} /></span>
                  <div>
                    <h3>{d.title}</h3>
                    <p>{d.body}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </section>
        )}

        {study.delivered.length > 0 && (
          <section id="delivered" className="wrap">
            <Reveal className={s.delivered}>
              <h2>What I<br />delivered</h2>
              <ul>
                {study.delivered.map(d => <li key={d}><i aria-hidden="true"><Check size={14} strokeWidth={3} /></i>{d}</li>)}
              </ul>
            </Reveal>
          </section>
        )}

        <section className={`wrap ${s.nextWrap}`}>
          <Link href={`/work/${next.slug}`} className={s.next}>
            <span className={s.nextCopy}>
              <span className={s.small}>Next project</span>
              <strong>{next.title}</strong>
              <span>{next.category}</span>
              <ArrowDot size={56} className={s.nextDot} />
            </span>
            <span className={s.nextShot}>
              {next.nda ? <img src={next.image} alt="" className={s.nextMark} /> : <Image src={next.image} alt="" fill sizes="(max-width: 900px) 100vw, 620px" className={next.contain ? s.contain : s.cover} />}
            </span>
          </Link>
        </section>
      </main>
      <StartProject />
      <Footer />
    </>
  );
}
