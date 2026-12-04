import type { Metadata } from "next";
import { agency } from "@/lib/agency";
export const metadata: Metadata = { title: "L’agence" };
export default function Agence() {
  return (
    <div className="wrap" style={{ paddingBlock: "8rem 6rem" }}>
      <h1 className="display-xl" data-reveal="up">L’agence</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "3rem", marginTop: "3rem" }}>
        <p className="lede" data-reveal="up">{agency.name} est une agence immobilière installée à {agency.city}. {agency.tagline}.</p>
        <div data-reveal="up">
          <p>Contact direct : <a className="mc-link mc-link-dark" href={`tel:${agency.phoneTel}`}>{agency.phoneDisplay}</a> (téléphone et WhatsApp), <a className="mc-link mc-link-dark" href={`mailto:${agency.email}`}>{agency.email}</a>.</p>
          <p>L’histoire de l’agence, son équipe et ses références seront ajoutées avec les informations que l’agence validera.</p>
        </div>
      </div>
    </div>
  );
}
