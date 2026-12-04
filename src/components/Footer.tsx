import Link from "next/link";
import { agency } from "@/lib/agency";

export function Footer() {
  return (
    <footer className="chapter-dark" style={{ paddingBlock: "5rem 2rem" }}>
      <div className="wrap" style={{ display: "grid", gap: "3rem" }}>
        <p className="display-l" style={{ margin: 0 }}>Merci<span style={{ color: "var(--brass)" }}>.</span></p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: "2rem" }}>
          <div><p style={{ opacity: .7, margin: 0 }}>Agence</p><p style={{ margin: 0 }}>{agency.name}<br />{agency.city}, {agency.country}</p></div>
          <div><p style={{ opacity: .7, margin: 0 }}>Contact</p><p style={{ margin: 0 }}>
            <a href={`tel:${agency.phoneTel}`}>{agency.phoneDisplay}</a><br /><a href={`mailto:${agency.email}`}>{agency.email}</a></p></div>
          <div><p style={{ opacity: .7, margin: 0 }}>Explorer</p><p style={{ margin: 0 }}>
            {agency.nav.slice(0, 4).map((l) => <span key={l.href}><Link href={l.href}>{l.label}</Link><br /></span>)}</p></div>
          <div><p style={{ opacity: .7, margin: 0 }}>Suivre</p><p style={{ margin: 0 }}>
            <a href={agency.facebook} target="_blank" rel="noopener noreferrer">Facebook</a><br /><Link href="/mentions-legales/">Mentions</Link></p></div>
        </div>
        <div className="hair" style={{ paddingTop: "1rem", display: "flex", flexWrap: "wrap", gap: "1rem", justifyContent: "space-between", fontSize: ".9rem" }}>
          <p style={{ margin: 0, opacity: .75 }}>Démonstration conçue pour {agency.name}. Non validée par l’agence.</p>
          <p className="mc-sign" style={{ margin: 0 }}>
            Made with <span aria-hidden="true">♥</span> by{" "}
            <a href="https://orioncrm.fr" target="_blank" rel="noopener noreferrer" aria-label="ORION — opens in a new tab">ORION</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
