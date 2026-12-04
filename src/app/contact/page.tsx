import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Map } from "@/components/MapLoader";
import { agency } from "@/lib/agency";
export const metadata: Metadata = { title: "Contact" };
export default function Contact() {
  return (
    <div className="wrap" style={{ paddingBlock: "8rem 6rem" }}>
      <h1 className="display-xl" data-reveal="up">Contact</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: "4rem", margin: "3rem 0" }}>
        <div>
          <p><a className="mc-link mc-link-dark" href={`tel:${agency.phoneTel}`}>{agency.phoneDisplay}</a><br />
            <a className="mc-link mc-link-dark" href={`mailto:${agency.email}`}>{agency.email}</a></p>
          <p>{agency.city}, {agency.country}</p>
        </div>
        <ContactForm subject="Bonjour, je vous écris depuis votre site." />
      </div>
      <Map center={agency.officeLatLng} label="Sahloul, Sousse (position approximative du quartier)" />
    </div>
  );
}
