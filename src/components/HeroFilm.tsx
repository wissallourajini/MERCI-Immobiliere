"use client";
import { useEffect, useRef, useState } from "react";
import { gsap, reducedMotion } from "@/lib/gsap";
import { agency } from "@/lib/agency";


export function HeroFilm() {
  const root = useRef<HTMLElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  // Entrance: gated by the pre-paint CSS state, released when the intro is done.
  useEffect(() => {
    const go = () => {
      if (reducedMotion()) return;
      gsap.to(".mc-hero-title .ln > span", { y: 0, yPercent: 0, opacity: 1, duration: 1.2, ease: "expo.out", stagger: 0.12, overwrite: true });
    };
    window.addEventListener("mc:intro-done", go);
    return () => window.removeEventListener("mc:intro-done", go);
  }, []);

  useEffect(() => {
    const v = vid.current, r = root.current;
    if (!v || !r) return;
    v.src = matchMedia("(max-aspect-ratio: 1/1)").matches ? "/assets/hero/film-mobile.mp4" : "/assets/hero/film-desktop.mp4";
    if (reducedMotion()) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.2 });
    io.observe(r);
    setPlaying(!v.paused);
    v.addEventListener("play", () => setPlaying(true)); v.addEventListener("pause", () => setPlaying(false));
    return () => { io.disconnect(); };
  }, []);

  const toggle = () => { const v = vid.current; if (!v) return; v.paused ? v.play() : v.pause(); };

  return (
    <section ref={root} className="mc-hero" aria-label="Film d’ouverture">
      <picture>
        <img className="poster" src="/assets/hero/poster.webp" alt="" fetchPriority="high" />
      </picture>
      <video ref={vid} poster="/assets/hero/poster.webp" muted loop playsInline preload="auto"
        autoPlay={!reducedMotion()} aria-hidden="true" />
      <div className="mc-hero-main"><h1 className="mc-hero-title">
        <span className="ln"><span>Merci</span></span>
        <span className="ln"><span style={{ color: "var(--brass)" }}>immobilier</span></span>
      </h1>
      <p className="mc-hero-sub">Agence immobilière à {agency.city}. {agency.tagline}.</p></div>
      <div className="mc-hero-ctl">
        <button onClick={toggle} aria-label={playing ? "Mettre le film en pause" : "Lancer le film"}>{playing ? "Pause" : "Lecture"}</button>
      </div>
    </section>
  );
}
