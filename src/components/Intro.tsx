"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { Skyline } from "./Skyline";

// Authored intro, once per session: the skyline is drawn, "merci" is written, the curtain lifts.
export function Intro() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const d = document.documentElement;
    const done = () => { delete d.dataset.intro; sessionStorage.setItem("mc:intro", "1"); window.dispatchEvent(new Event("mc:intro-done")); };
    if (d.dataset.intro !== "1") { window.dispatchEvent(new Event("mc:intro-done")); return; }
    const paths = gsap.utils.toArray<SVGPathElement | SVGLineElement>(".bld", root.current!);
    paths.forEach((p) => { const l = p.getTotalLength(); gsap.set(p, { strokeDasharray: l, strokeDashoffset: l }); });
    const tl = gsap.timeline({ defaults: { ease: "expo.out" }, onComplete: done });
    tl.to(paths, { strokeDashoffset: 0, duration: 1.4, stagger: 0.07, ease: "power2.inOut" })
      .to(".win", { opacity: 1, duration: 0.5, stagger: { each: 0.012, from: "random" }, ease: "none" }, "-=0.7")
      .from(".mc-intro-word span", { yPercent: 115, duration: 0.9, stagger: 0.06 }, "-=0.3")
      .to(root.current, { clipPath: "inset(0 0 100% 0)", duration: 1.0, ease: "expo.inOut" }, "+=0.5");
    const skip = () => tl.progress(1);
    window.addEventListener("keydown", skip, { once: true });
    return () => window.removeEventListener("keydown", skip);
  }, { scope: root });
  return (
    <div ref={root} className="mc-intro" aria-hidden="true" style={{ clipPath: "inset(0)" }}>
      <div style={{ width: "min(92vw, 900px)", color: "var(--brass)" }}>
        <Skyline className="" />
        <p className="mc-intro-word display-l" style={{ textAlign: "center", margin: "1rem 0 0", color: "var(--paper)", overflow: "hidden", lineHeight: 1 }}>
          {"merci".split("").map((c, i) => <span key={i} style={{ display: "inline-block" }}>{c}</span>)}
        </p>
      </div>
      <style>{`.mc-intro .bld{fill:none;stroke:var(--brass);stroke-width:1.5;vector-effect:non-scaling-stroke}.mc-intro .win{fill:var(--brass);opacity:0}`}</style>
    </div>
  );
}
