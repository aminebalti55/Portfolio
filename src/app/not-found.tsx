import type { Metadata } from "next";
import { Header } from "@/components/site/Header";
import { GlowTop } from "@/components/site/GlowTop";
import { Button } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page isn’t here. Head back home or browse the work.",
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="nf">
        <GlowTop />
        <p className="nf-num" aria-hidden="true">404</p>
        <h1>This page isn’t here</h1>
        <p className="nf-sub">The link is broken, or the page has moved.</p>
        <div className="nf-actions">
          <Button href="/">Take me home</Button>
          <Button href="/work" kind="glass">Browse the work</Button>
        </div>
        <style>{`
          .nf{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100svh;padding:120px 20px 60px;overflow:hidden;text-align:center}
          .nf>*:not(:first-child){position:relative}
          .nf-num{margin:0;font-size:clamp(150px,22vw,330px);line-height:.85;font-weight:600;letter-spacing:-.04em;color:rgba(255,255,255,.16);-webkit-text-stroke:1px rgba(255,255,255,.12);background:linear-gradient(170deg,rgba(255,255,255,.55),rgba(255,255,255,.12) 55%,rgba(255,255,255,.3));-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 20px 50px rgba(0,0,0,.35));animation:nf-in 1.1s cubic-bezier(.2,.8,.2,1) both}
          .nf h1{margin:64px 0 0;font-size:clamp(30px,2.7vw,40px);line-height:1.15;font-weight:600;letter-spacing:-.02em}
          .nf-sub{margin:12px 0 0;font-size:17px;color:var(--text-2)}
          .nf-actions{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-top:44px}
          .nf-actions a{height:52px;gap:18px;padding:6px 6px 6px 22px;font-size:15px}
          .nf-actions a i{width:40px;height:40px}
          @keyframes nf-in{from{opacity:0;transform:translateY(40px) scale(.96)}}
          @media (max-width:900px){.nf h1{margin-top:40px}.nf-actions{flex-direction:column;width:100%}.nf-actions a{width:100%;height:60px}}
        `}</style>
      </main>
    </>
  );
}
