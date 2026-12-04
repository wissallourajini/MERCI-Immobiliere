"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, reducedMotion } from "@/lib/gsap";
import { Skyline } from "./Skyline";

const CHAPTERS = [
  { t: "Louer à l’année", p: "Étages de villa, appartements, locaux : des locations longue durée à Sahloul et autour de Sousse.", href: "/biens/?usage=location" },
  { t: "Louer meublé", p: "Des biens prêts à vivre, comme l’étage de villa S+3 meublé publié ce mois-ci.", href: "/biens/?usage=location" },
  { t: "Acheter", p: "Vous cherchez à acheter ? Dites-nous le quartier, le budget, les pièces : nous cherchons avec vous.", href: "/biens/?usage=vente" },
  { t: "Vendre", p: "Vous avez un bien à vendre ou à louer ? Confiez-le à l’agence, nous nous occupons des visites.", href: "/proprietaires/" },
];

// Focal set-piece: the pinned skyline is drawn by the scroll, its windows light up chapter by chapter.
export function SkylineChapters() {
  const root = useRef<HTMLElement>(null);
  const [on, setOn] = useState(0);
  const [static_, setStatic] = useState(false);
  useGSAP(() => {
    if (reducedMotion()) { setStatic(true); return; }
    const lines = gsap.utils.toArray<SVGPathElement | SVGLineElement>(".bld", root.current!);
    const wins = gsap.utils.toArray<SVGRectElement>(".win", root.current!);
    lines.forEach((l) => { const len = l.getTotalLength(); gsap.set(l, { strokeDasharray: len, strokeDashoffset: len }); });
    ScrollTrigger.create({
      trigger: root.current, start: "top top", end: "+=" + innerHeight * 3.2, pin: true, scrub: 0.6,
      onUpdate: (s) => {
        const p = s.progress, draw = Math.min(1, p / 0.35);
        lines.forEach((l, i) => gsap.set(l, { strokeDashoffset: (1 - Math.min(1, Math.max(0, draw * 1.4 - i * 0.05))) * (l.getTotalLength()) }));
        const lit = Math.floor(wins.length * Math.max(0, (p - 0.2) / 0.8));
        wins.forEach((w, i) => (w.style.opacity = i < lit ? "1" : "0"));
        setOn(Math.min(CHAPTERS.length - 1, Math.floor(Math.max(0, p - 0.12) / 0.22)));
      },
    });
  }, { scope: root });
  return (
    <section ref={root} className={`mc-sky chapter-dark${static_ ? " is-static" : ""}`} aria-labelledby="sky-h" style={static_ ? { height: "auto" } : undefined}>
      <div className="mc-sky-head"><h2 id="sky-h" className="display-l">Quatre façons<br />de dire merci</h2></div>
      {static_ ? (
        <div className="wrap" style={{ display: "grid", gap: "2rem", padding: "2rem var(--pad) 4rem" }}>
          {CHAPTERS.map((c) => <div key={c.t}><h3 className="display-m">{c.t}</h3><p>{c.p}</p><Link className="mc-link" href={c.href}>Voir →</Link></div>)}
        </div>
      ) : (
        <>
          <Skyline />
          <div className="mc-sky-panels" style={{ position: "absolute", left: 0, right: 0, top: "34%", height: "30%", minHeight: 0, padding: 0 }}>
            {CHAPTERS.map((c, i) => (
              <div key={c.t} className="mc-sky-panel" data-on={on === i ? 1 : 0} aria-hidden={on !== i}>
                <h3 className="display-l">{c.t}</h3>
                <div><p style={{ margin: "0 0 1rem" }}>{c.p}</p><Link className="mc-link" href={c.href} tabIndex={on === i ? 0 : -1}>Voir →</Link></div>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
