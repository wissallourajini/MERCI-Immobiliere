"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { agency, waLink } from "@/lib/agency";

export function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const path = usePathname();
  const home = path === "/";
  useEffect(() => {
    const on = () => setSolid(window.scrollY > window.innerHeight * (home ? 0.85 : 0.05));
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [home]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = open ? "hidden" : "";
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, [open]);
  const dark = !home && !solid; // inner pages open on paper: ink header
  return (
    <>
      <header className="mc-header" data-solid={solid || !home ? "1" : "0"} style={dark ? undefined : undefined}>
        <div className="mc-nav mc-nav-left">
          <button className="mc-menu-btn" onClick={() => setOpen(true)} aria-expanded={open} aria-controls="drawer">
            <i aria-hidden="true" /> Menu
          </button>
          <nav aria-label="Principal" className="mc-nav-links">
            {agency.nav.slice(0, 3).map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
          </nav>
        </div>
        <Link href="/" className="mc-brand" aria-label="MERCI immobilier — accueil" onClick={() => setOpen(false)}>
          <img className="mc-logo" src="/assets/brand/profile.webp" alt="" width="40" height="40" />
          <span className="mc-brand-text"><b>Merci</b><small>Immobilier</small></span>
        </Link>
        <div className="mc-nav mc-nav-right">
          <nav aria-label="Secondaire" className="mc-nav-links">
            {agency.nav.slice(3).map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
          </nav>
          <a className="mc-pill" href={waLink("Bonjour, je vous contacte depuis votre site.")} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        </div>
      </header>
      <div id="drawer" className="mc-drawer" data-open={open ? "1" : "0"} role="dialog" aria-modal="true" aria-label="Menu" aria-hidden={!open} inert={!open}>
        <div className="mc-drawer-top">
          <span className="mc-brand" style={{ flexDirection: "column", alignItems: "flex-start", gap: 2 }}><b>Merci</b><small>Immobilier · Sahloul, Sousse</small></span>
          <button onClick={() => setOpen(false)}>Fermer</button>
        </div>
        <nav aria-label="Principal">
          {agency.nav.map((l, i) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} style={{ transitionDelay: open ? `${0.25 + i * 0.06}s` : "0s" }}>
              <sup>0{i + 1}</sup>{l.label}
            </Link>
          ))}
        </nav>
        <div className="mc-drawer-foot">
          <a href={`tel:${agency.phoneTel}`}>{agency.phoneDisplay}</a>
          <a href={`mailto:${agency.email}`}>{agency.email}</a>
          <span>{agency.city}</span>
        </div>
      </div>
    </>
  );
}
