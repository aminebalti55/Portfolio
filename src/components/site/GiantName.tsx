"use client";

import s from "./site.module.css";

// The fill layer is masked by a circle centred on the pointer (--mx/--my); CSS grows it on hover.
export function GiantName() {
  return (
    <div
      className={s.giant}
      aria-hidden="true"
      onPointerMove={e => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
    >
      <span className={s.giantLine}>Amine</span>
      <span className={s.giantFill}>Amine</span>
    </div>
  );
}
