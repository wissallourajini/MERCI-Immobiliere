import Link from "next/link";
export default function NotFound() {
  return (
    <div className="wrap" style={{ paddingBlock: "10rem 8rem" }}>
      <h1 className="display-xl">Introuvable</h1>
      <p style={{ margin: "2rem 0" }}>Cette page n’existe pas ou a changé d’adresse.</p>
      <Link className="mc-link mc-link-dark" href="/biens/">Voir les biens →</Link>
    </div>
  );
}
