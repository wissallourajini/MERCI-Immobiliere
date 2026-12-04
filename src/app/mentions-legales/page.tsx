import type { Metadata } from "next";
export const metadata: Metadata = { title: "Mentions" };
export default function Legal() {
  return (
    <div className="wrap" style={{ paddingBlock: "8rem 6rem", maxWidth: "70ch" }}>
      <h1 className="display-l">Mentions</h1>
      <p>Ce site est une démonstration réalisée par ORION pour MERCI immobilier. L’agence ne l’a ni commandée, ni validée. Il est volontairement exclu des moteurs de recherche.</p>
      <p>Les informations de contact proviennent de la page Facebook publique de l’agence. Les informations légales (raison sociale, immatriculation, adresse) seront renseignées avec l’agence en cas de mise en ligne.</p>
    </div>
  );
}
