import s from "./site.module.css";

/** The orange glow + light-streak band that opens every inner page. Purely decorative. */
export function GlowTop({ className }: { className?: string }) {
  return (
    <div className={`${s.glowTop} ${className ?? ""}`} aria-hidden="true">
      <span className={s.glowWide} />
      <span className={s.glowCore} />
      <span className={s.streaks} />
      <span className={s.topShade} />
    </div>
  );
}
