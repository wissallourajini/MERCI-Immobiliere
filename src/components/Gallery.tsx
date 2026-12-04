"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Property } from "@/lib/properties";

// Detail gallery: one framed main photo, a thumbnail strip, full-screen viewer on click.
export function Gallery({ p }: { p: Property }) {
  const [cur, setCur] = useState(0);
  const [open, setOpen] = useState(false);
  const start = useRef(0);
  const trigger = useRef<HTMLElement | null>(null);
  const n = p.images.length;
  const go = useCallback((d: number) => setCur((i) => (i + d + n) % n), [n]);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); };
    window.addEventListener("keydown", k); document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; trigger.current?.focus(); };
  }, [open, go]);
  const im = p.images[cur];
  return (
    <div className="mc-detail-gal">
      <button className="mc-detail-main" data-cursor="Agrandir" aria-label={`Agrandir la photo ${cur + 1} sur ${n}`}
        onClick={(e) => { trigger.current = e.currentTarget; setOpen(true); }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={im.src} alt={im.alt} width={im.w} height={im.h} />
        <span className="mc-detail-count">{cur + 1} / {n}</span>
      </button>
      <div className="mc-thumbs" role="group" aria-label="Photos du bien">
        {p.images.map((t, i) => (
          <button key={t.src} onClick={() => setCur(i)} aria-label={`Photo ${i + 1} : ${t.alt}`} aria-current={i === cur}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={t.src} alt="" width={t.w} height={t.h} loading="lazy" />
          </button>
        ))}
      </div>
      {open && (
        <div className="mc-gal" role="dialog" aria-modal="true" aria-label={`Galerie photos — ${p.title}`}
          onTouchStart={(e) => (start.current = e.touches[0].clientX)}
          onTouchEnd={(e) => { const dx = e.changedTouches[0].clientX - start.current; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1rem var(--pad)" }}>
            <span>{cur + 1} / {n} — {p.title}</span>
            <button autoFocus onClick={() => setOpen(false)}>Fermer</button>
          </div>
          <figure>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={im.src} alt={im.alt} /></figure>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "1rem var(--pad)" }}>
            <button onClick={() => go(-1)} aria-label="Photo précédente">←</button>
            <span style={{ alignSelf: "center", opacity: .8 }}>{im.alt}</span>
            <button onClick={() => go(1)} aria-label="Photo suivante">→</button>
          </div>
        </div>
      )}
    </div>
  );
}
