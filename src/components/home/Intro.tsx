"use client";

import { useEffect, useState } from "react";
import { Logo } from "@/components/site/ui";
import s from "./home.module.css";

/** First-visit intro: the M assembles, flies to the nav and the page opens through a circle. */
export function Intro() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (document.documentElement.dataset.intro === "skip") return; // CSS already hides it
    // 3s: after the hero's own entrance finishes, so flipping the flag never jumps an animation.
    const t = setTimeout(() => {
      try {
        sessionStorage.setItem("intro", "1");
      } catch {}
      document.documentElement.dataset.intro = "skip";
      setDone(true);
    }, 3000);
    return () => clearTimeout(t);
  }, []);

  if (done) return null;
  return (
    <div className={`intro-screen ${s.intro}`} aria-hidden="true">
      <Logo className={s.introLogo} size={160} />
    </div>
  );
}
