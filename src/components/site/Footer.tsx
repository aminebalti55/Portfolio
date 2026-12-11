import { Link } from "next-view-transitions";
import { socials } from "@/lib/content";
import { Brand, GithubIcon, LinkedinIcon } from "./ui";
import { navLinks } from "./nav";
import { GiantName } from "./GiantName";
import s from "./site.module.css";

export function Footer() {
  return (
    <footer className={s.footer}>
      <div className={`wrap ${s.footRow}`}>
        <Brand />
        <nav className={s.footLinks} aria-label="Footer">
          {navLinks.map(l => <Link key={l.href} href={l.href}>{l.label}</Link>)}
        </nav>
        <div className={s.contactRow}>
          <a href={`mailto:${socials.email}`}>{socials.email}</a>
          <a href={socials.linkedin} target="_blank" rel="noreferrer"><LinkedinIcon />LinkedIn</a>
          <a href={socials.github} target="_blank" rel="noreferrer"><GithubIcon />GitHub</a>
        </div>
      </div>
      <div className={`wrap ${s.footSmall}`}>
        <span>© {new Date().getFullYear()} Med Amine Balti</span>
        <span>Remote · EU + US overlap</span>
      </div>
      <GiantName />
    </footer>
  );
}
