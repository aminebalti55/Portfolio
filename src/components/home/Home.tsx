import Image from "next/image";
import { Link } from "next-view-transitions";
import { ArrowUpRight } from "lucide-react";
import { socials } from "@/lib/content";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { StartProject } from "@/components/site/StartProject";
import { Reveal } from "@/components/site/Reveal";
import { ArrowDot, Button, GithubIcon, Icon, LinkedinIcon } from "@/components/site/ui";
import { Intro } from "./Intro";
import { WorkArc } from "./WorkArc";
import { HowIWork } from "./HowIWork";
import s from "./home.module.css";

const services = [
  { label: "Web App Development", icon: "stack" },
  { label: "SaaS Development", icon: "cloud" },
  { label: "Website Design", icon: "squares-four" },
  { label: "Speed & Performance", icon: "gauge" },
  { label: "Product Strategy", icon: "lightbulb" },
];

const companies = [
  { name: "Onlined", logo: "/images/2026/onlined.svg", w: 166, h: 41, built: "Custom platforms for the agency's clients", where: "United Kingdom", wide: true },
  { name: "Compass Solutions", logo: "/images/projects/brand-2026/compass-white.svg", w: 127, h: 40, built: "Every vehicle in the fleet, tracked live", where: "Tunisia", href: "/work/compass" },
  { name: "FEV", logo: "/images/projects/brand-2026/fev.svg", w: 109, h: 40, built: "Vehicle test data, turned into answers", where: "Germany", href: "/work/fledem" },
  { name: "InvoiceBirds", logo: "/images/projects/brand-2026/invoicebirds.svg", w: 188, h: 40, built: "An invoicing app that gets people paid", where: "United Kingdom", href: "/work/invoicebirds" },
  { name: "RHIS Solutions", logo: "/images/projects/brand-2026/rhis.png", w: 126, h: 30, built: "Shift planning and pay for restaurant groups", where: "Tunisia", href: "/work/easyrhis" },
];

const freelance = [
  { name: "AutoAlly", kind: "Car marketplace", href: "/work/autoally" },
  { name: "Mont Rapido", kind: "Towing service", href: "/work/romorquage" },
  { name: "QARTIA", kind: "Olive oil website", href: "/work/qartia" },
];

const notes = [
  { href: "/blog/multi-tenant-saas-architecture", cat: "Architecture", title: "Multi-tenant SaaS without leaking complexity", read: "8 min read", img: "/images/2026/note-architecture.webp" },
  { href: "/blog/development-workflow", cat: "Delivery", title: "From ambiguous brief to production software", read: "6 min read", img: "/images/2026/note-delivery.webp" },
  { href: "/blog/scaling-websocket-signalr", cat: "Real-time", title: "What enterprise SignalR work taught me about live products", read: "7 min read", img: "/images/2026/note-realtime.webp" },
];

const quotes: { name: string; role: string; quote: string; photo: string; logo?: { src: string; w: number; h: number }; brand: string }[] = [
  { name: "Nabil Zakaria", role: "Data Scientist, FEV", photo: "/images/people/nabil.webp", brand: "FEV", logo: { src: "/images/projects/brand-2026/fev.svg", w: 60, h: 22 },
    quote: "Amine joined a large codebase mid-project and found his way around it fast. He asks the right questions early and delivers what we agreed, when we agreed it." },
  { name: "Ramy Jaiem", role: "Founder & CEO, Compass Solutions", photo: "/images/people/ramy.webp", brand: "Compass Solutions", logo: { src: "/images/projects/brand-2026/compass-white.svg", w: 70, h: 22 },
    quote: "Amine was a crucial part of our team and helped ship multiple live modules of our fleet platform. He thinks about the business, not only the code, and says so when an idea is bad." },
  { name: "Heni Hcini", role: "Product Designer, InvoiceBirds", photo: "/images/people/heni.webp", brand: "InvoiceBirds", logo: { src: "/images/projects/brand-2026/invoicebirds.svg", w: 90, h: 19 },
    quote: "Amine built InvoiceBirds end to end. I hand him a design and get it back built the way I drew it, down to the spacing. If something won’t work on a real screen, he tells me early and brings a fix." },
  { name: "Andrew Murray", role: "Client, AutoAlly", photo: "/images/people/andrew.webp", brand: "AutoAlly",
    quote: "I came with an idea for a used-car marketplace and no technical background. Amine turned it into a working product and explained each step in plain English." },
];

function Hero() {
  return (
    <section className={s.hero}>
      <span className={s.heroWarm} aria-hidden="true" />
      <span className={s.orbGlow} aria-hidden="true" />
      <span className={s.orb} aria-hidden="true" />
      <div className={s.portrait}>
        <Image src="/images/amine-portrait.png" alt="Med Amine Balti" fill priority sizes="(max-width: 900px) 336px, 540px" className={s.portraitImg} />
      </div>
      <span className={s.portraitFade} aria-hidden="true" />

      <div className={s.heroLeft}>
        <p className={`${s.role} ${s.rise}`}>Product engineer</p>
        <h1 className={`${s.h1} ${s.rise}`}>I build<br />web apps<br />and SaaS</h1>
        <p className={`${s.avail} ${s.rise}`}>Remote · EU + US overlap</p>
      </div>

      <div className={`${s.brief} ${s.rise}`}>
        <p className={s.statement}>From the first call <span>to launch day.</span></p>
        <p className="lead">I design and build web apps, SaaS products and business websites for founders and growing teams.</p>
        <Button href="/hire" className={s.briefBtn}>Start a project</Button>
        <div className={s.heroContact}>
          <a href={`mailto:${socials.email}`}>{socials.email}</a>
          <a href={socials.linkedin} target="_blank" rel="noreferrer"><LinkedinIcon />LinkedIn</a>
          <a href={socials.github} target="_blank" rel="noreferrer"><GithubIcon />GitHub</a>
        </div>
      </div>

      <ul className={`${s.services} ${s.rise}`} aria-label="What I do">
        {services.map(sv => (
          <li key={sv.label}><Icon name={sv.icon} />{sv.label}</li>
        ))}
      </ul>
    </section>
  );
}

function WorkedWith() {
  return (
    <section className={`wrap ${s.worked}`} aria-labelledby="worked-heading">
      <div className={s.workedIntro}>
        <h2 id="worked-heading" className="h2">Who I&apos;ve<br />built for</h2>
        <p className="lead">I join the team, learn how the business runs, then build the product with them.</p>
      </div>
      <Link href="/work" className={s.textLink}>See the work <ArrowDot size={44} /></Link>
      <ul className={s.companies}>
        {companies.map((c, i) => {
          const body = (
            <>
              <img src={c.logo} alt={c.name} width={c.w} height={c.h} className={s.coLogo} />
              <span className={s.coInfo}>
                <strong>{c.built}</strong>
                <span>{c.where}</span>
              </span>
            </>
          );
          return (
            <Reveal as="li" key={c.name} delay={i * 0.06} className={`${s.co} ${c.wide ? s.coWide : ""}`}>
              {c.href ? <Link href={c.href} className={s.coLink}>{body}</Link> : <div className={s.coLink}>{body}</div>}
            </Reveal>
          );
        })}
        <Reveal as="li" delay={0.3} className={`${s.co} ${s.coFree}`}>
          <p className={s.freeTitle}>Freelance client work</p>
          <ul>
            {freelance.map(f => (
              <li key={f.name}><Link href={f.href}><span>{f.name}</span><span>{f.kind}</span></Link></li>
            ))}
          </ul>
        </Reveal>
      </ul>
    </section>
  );
}

function Testimonials() {
  return (
    <section className={s.quotes} aria-labelledby="quotes-heading">
      <div className={`wrap ${s.quotesHead}`}>
        <h2 id="quotes-heading" className="h2">What it&apos;s like<br />to work with me</h2>
        <p className="lead">Four people from four of the projects on this page, each in their own words.</p>
      </div>
      <ul className={`wrap ${s.quoteRow}`}>
        {quotes.map((q, i) => (
          <Reveal as="li" key={q.name} delay={i * 0.06} className={s.quote}>
            <figure>
              <div className={s.quoteHead}>
                <img src={q.photo} alt={q.name} width={72} height={72} className={s.quotePhoto} loading="lazy" />
                {q.logo
                  ? <img src={q.logo.src} alt={q.brand} width={q.logo.w} height={q.logo.h} className={s.quoteLogo} loading="lazy" />
                  : <span className={s.quoteBrand}>{q.brand}</span>}
              </div>
              <blockquote>“{q.quote}”</blockquote>
              <figcaption><strong>{q.name}</strong><span>{q.role}</span></figcaption>
            </figure>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

function Notes() {
  return (
    <section id="notes" className={s.notes} aria-labelledby="notes-heading">
      <span className={s.notesBand} aria-hidden="true" />
      <div className={`wrap ${s.notesHead}`}>
        <h2 id="notes-heading" className="h2">Notes from<br />real projects</h2>
        <p className="lead">Three write-ups on problems I had to solve while building these products.</p>
      </div>
      <div className={`wrap ${s.noteRow}`}>
        {notes.map((n, i) => (
          <Reveal as="article" key={n.href} delay={i * 0.08} className={`${s.note} ${i === 1 ? s.noteMid : ""}`}>
            <Link href={n.href} className={s.noteLink}>
              <span className={s.notePic}><Image src={n.img} alt="" fill sizes="(max-width: 900px) 350px, 456px" /></span>
              <span className={s.noteCat}>{n.cat}</span>
              <h3>{n.title}</h3>
              <span className={s.noteRead}>{n.read}</span>
              <i className={s.noteArrow} aria-hidden="true"><ArrowUpRight size={22} strokeWidth={2.2} /></i>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Home() {
  return (
    <>
      <Intro />
      <Header />
      <main>
        <Hero />
        <WorkedWith />
        <WorkArc />
        <HowIWork />
        <Testimonials />
        <Notes />
        <StartProject />
      </main>
      <Footer />
    </>
  );
}
