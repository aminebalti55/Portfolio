"use client";

import { useEffect, useRef, useState } from "react";
import { Icon, Logo } from "@/components/site/ui";
import s from "./home.module.css";

const steps = [
  { n: "01", label: "Understand", icon: "chats-circle" },
  { n: "02", label: "Design", icon: "pen-nib" },
  { n: "03", label: "Build", icon: "code" },
  { n: "04", label: "Launch", icon: "rocket-launch" },
];
const skills = [
  { label: "Full-stack development", icon: "stack" },
  { label: "SaaS creation", icon: "cloud" },
  { label: "Design systems", icon: "squares-four" },
  { label: "Performance", icon: "gauge" },
  { label: "Product thinking", icon: "lightbulb" },
];

// Hub geometry in design pixels (desktop 1440x1100, phone 390x860). The M sits in the middle; wires appear once it is switched on.
const G = {
  desk: { w: 1440, h: 1100, cx: 720, top: 526, bottom: 714, stepY: 392, skillY: 848, stepX: [432, 624, 816, 1008], skillX: [288, 504, 720, 936, 1152] },
  phone: { w: 390, h: 860, cx: 195, top: 456, bottom: 600, stepY: 364, skillY: 692, stepX: [52, 147, 243, 338], skillX: [55, 125, 195, 265, 335] },
};

type Phase = "off" | "on" | "merge" | "beams" | "open";

function Hub({ g, phase }: { g: typeof G.desk; phase: Phase }) {
  const up = (x: number) => `M ${g.cx} ${g.top} C ${g.cx} ${g.top - 100} ${x} ${g.stepY + 100} ${x} ${g.stepY}`;
  const down = (x: number) => `M ${g.cx} ${g.bottom} C ${g.cx} ${g.bottom + 100} ${x} ${g.skillY - 100} ${x} ${g.skillY}`;
  const paths = [...g.stepX.map(up), ...g.skillX.map(down)];
  const lit = phase === "beams" || phase === "open";
  return (
    <svg className={`${s.beams} ${lit ? s.beamsLit : ""}`} viewBox={`0 0 ${g.w} ${g.h}`} preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id={`bg-${g.w}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff8a3d" />
          <stop offset="1" stopColor="#ff4d00" />
        </linearGradient>
      </defs>
      {paths.map((d, i) => (
        <g key={i} style={{ ["--i" as string]: i }}>
          <path d={d} className={s.beamBase} pathLength={1} />
          <path d={d} className={s.beamGlow} pathLength={1} stroke={`url(#bg-${g.w})`} />
          <path d={d} className={s.beamCore} pathLength={1} />
          <circle r={phase === "open" ? 2.6 : 0} className={s.pulse}>
            <animateMotion dur={`${2.4 + (i % 3) * 0.5}s`} repeatCount="indefinite" path={d} begin={`${i * 0.17}s`} />
          </circle>
        </g>
      ))}
    </svg>
  );
}

export function HowIWork() {
  const [phase, setPhase] = useState<Phase>("off");
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const toggle = () => {
    timers.current.forEach(clearTimeout);
    if (phase !== "off") return setPhase("off");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return setPhase("open");
    setPhase("on");
    timers.current = [
      setTimeout(() => setPhase("merge"), 650),
      setTimeout(() => setPhase("beams"), 1250),
      setTimeout(() => setPhase("open"), 1900),
    ];
  };

  const open = phase === "open";
  const node = (x: number, y: number, g: typeof G.desk) => ({ left: `${(x / g.w) * 100}%`, top: `${(y / g.h) * 100}%` });

  return (
    <section id="experience" className={s.how} aria-labelledby="how-heading" data-phase={phase}>
      <span className={s.howGlow} aria-hidden="true" />
      <div className={`wrap ${s.howHead}`}>
        <h2 id="how-heading" className="h2">What you get when<br />you switch me on</h2>
        <p className="lead">I take your product through four steps, from the first call to launch, and bring five skills to each one.</p>
      </div>

      {(["desk", "phone"] as const).map(k => {
        const g = G[k];
        return (
          <div key={k} className={`${s.hub} ${k === "phone" ? s.hubPhone : s.hubDesk}`} style={{ aspectRatio: `${g.w} / ${g.h}` }}>
            <Hub g={g} phase={phase} />
            <ol className={s.nodes} aria-label="Four steps">
              {steps.map((st, i) => (
                <li key={st.label} className={`${s.node} ${s.step} ${open ? s.nodeOn : ""}`} style={{ ...node(g.stepX[i], g.stepY, g), transitionDelay: `${i * 70}ms` }}>
                  <span className={s.nodeLabel}><b>{st.n}</b> {st.label}</span>
                  <span className={s.tileIcon}><Icon name={st.icon} size={28} /></span>
                </li>
              ))}
            </ol>
            <ul className={s.nodes} aria-label="Five skills">
              {skills.map((sk, i) => (
                <li key={sk.label} className={`${s.node} ${s.skill} ${open ? s.nodeOn : ""}`} style={{ ...node(g.skillX[i], g.skillY, g), transitionDelay: `${280 + i * 70}ms` }}>
                  <span className={s.tileIcon}><Icon name={sk.icon} size={28} /></span>
                  <span className={s.nodeLabel}>{sk.label}</span>
                </li>
              ))}
            </ul>
            <button className={s.switch} style={node(g.cx, (g.top + g.bottom) / 2, g)} onClick={toggle} aria-pressed={phase !== "off"} aria-label={phase === "off" ? "Switch me on" : "Switch me off"}>
              <span className={s.track}>
                <span className={s.trackStreak} />
                <span className={s.trackShine} />
                <span className={s.offLabel}>OFF</span>
                <span className={s.onLabel}>ON</span>
              </span>
              <span className={s.knob}>
                <span className={s.knobShine} />
                <Logo className={s.knobM} size={68} />
              </span>
            </button>
            <p className={s.hint} style={{ top: `${((g.bottom + 26) / g.h) * 100}%` }}>Click to switch me on</p>
            <span className={s.floor} style={{ top: `${((g.bottom + 46) / g.h) * 100}%` }} aria-hidden="true" />
          </div>
        );
      })}
    </section>
  );
}
