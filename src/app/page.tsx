import Link from "next/link";
import { HeroFilm } from "@/components/HeroFilm";
import { SkylineChapters } from "@/components/SkylineChapters";
import { PropertyGrid } from "@/components/PropertyGrid";
import { LitWindows } from "@/components/LitWindows";
import { Map } from "@/components/MapLoader";
import { getAll } from "@/lib/properties";
import { agency, waLink } from "@/lib/agency";

export default function Home() {
  const items = getAll();
  return (
    <>
      <HeroFilm />

      <section style={{ background: "var(--brand-tint)" }}>
        <div className="wrap" style={{ paddingBlock: "clamp(2.5rem, 5vw, 4.5rem)", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "1.5rem 4rem", alignItems: "end" }}>
          <p className="display-l" data-reveal="up" style={{ margin: 0, maxWidth: "14ch" }}>
            Un toit, une clé, un merci.
          </p>
          <div data-reveal="up" style={{ display: "grid", gap: "1rem", justifyItems: "start", maxWidth: "46ch" }}>
            <p className="lede" style={{ margin: 0 }}>
              {agency.name} accompagne la vente, l’achat et la location de tout bien immobilier, depuis {agency.city}.
            </p>
            <Link className="mc-link mc-link-dark" href="/agence/">Rencontrer l’agence →</Link>
          </div>
        </div>
      </section>

      <section className="wrap" style={{ paddingBlock: "clamp(2.5rem, 5vw, 4rem) clamp(3rem, 6vw, 5rem)" }} aria-labelledby="biens-h">
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "end", gap: "1rem", marginBottom: "1.75rem" }}>
          <h2 id="biens-h" className="display-m" data-reveal="up">Les biens du moment</h2>
          <Link className="mc-link mc-link-dark" href="/biens/">Tous les biens →</Link>
        </div>
        <PropertyGrid items={items} extra={
          <li className="mc-card mc-card-cta">
            <div>
              <h3 className="display-m">Votre bien<br />ici</h3>
              <p>Vente ou location : confiez-le à l’agence. Photos, visites, suivi.</p>
            </div>
            <Link className="mc-link" href="/proprietaires/">Confier un bien →</Link>
          </li>
        } />
      </section>

      <SkylineChapters />

      <section className="chapter-teal" style={{ paddingBlock: "clamp(4rem, 9vw, 8rem)" }} aria-labelledby="map-h">
        <div className="wrap" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: "3rem", alignItems: "center" }}>
          <div>
            <h2 id="map-h" className="display-l" data-reveal="up">Sahloul,<br />Sousse</h2>
            <p className="lede" style={{ marginTop: "1.5rem" }}>L’agence travaille depuis Sahloul. Passez un coup de fil ou écrivez sur WhatsApp : {agency.phoneDisplay}.</p>
          </div>
          <div data-reveal="mask"><Map center={agency.officeLatLng} label="Sahloul, Sousse (position approximative du quartier)" /></div>
        </div>
      </section>

      <section className="chapter-dark" style={{ position: "relative", paddingBlock: "clamp(6rem, 14vw, 13rem)", overflow: "hidden" }} aria-labelledby="end-h">
        <LitWindows />
        <div className="wrap" style={{ position: "relative", pointerEvents: "none" }}>
          <h2 id="end-h" className="display-xl" data-reveal="up">Parlons<br />de votre projet</h2>
          <p style={{ margin: "2rem 0", maxWidth: "36ch" }}>Un appel, un message : la réponse vient de l’agence.</p>
          <div style={{ display: "flex", gap: ".75rem", flexWrap: "wrap", pointerEvents: "auto" }}>
            <a className="mc-pill" data-solid style={{ background: "var(--brass)", color: "var(--ink)", borderColor: "var(--brass)" }} href={waLink("Bonjour, j’aimerais parler de mon projet immobilier.")} target="_blank" rel="noopener noreferrer">Écrire sur WhatsApp</a>
            <a className="mc-pill" href={`tel:${agency.phoneTel}`}>Appeler {agency.phoneDisplay}</a>
          </div>
        </div>
      </section>
    </>
  );
}
