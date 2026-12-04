import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
export const metadata: Metadata = { title: "Confier un bien" };
export default function Owners() {
  return (
    <div className="wrap" style={{ paddingBlock: "8rem 6rem", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: "4rem" }}>
      <div>
        <h1 className="display-l" data-reveal="up">Confier<br />un bien</h1>
        <p className="lede" style={{ marginTop: "2rem" }}>Vente ou location : décrivez votre bien, l’agence vous rappelle.</p>
      </div>
      <ContactForm subject="Bonjour, je souhaite confier un bien à l’agence." />
    </div>
  );
}
