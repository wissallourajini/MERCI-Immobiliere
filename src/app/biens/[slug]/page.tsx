import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getAll, getProperty, formatPrice, specLine, TYPE_LABELS, USAGE_LABELS } from "@/lib/properties";
import { Gallery } from "@/components/Gallery";
import { ContactForm } from "@/components/ContactForm";
import { Map } from "@/components/MapLoader";
import { agency } from "@/lib/agency";

export const generateStaticParams = () => getAll().map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProperty((await params).slug);
  return { title: p?.title ?? "Bien introuvable" };
}

export default async function Property({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProperty((await params).slug);
  if (!p) notFound();
  return (
    <article className="wrap" style={{ paddingBlock: "7rem 5rem" }}>
      <p style={{ margin: 0 }}><Link className="mc-link mc-link-dark" href="/biens/">← Tous les biens</Link></p>
      <div className="mc-detail">
        <div className="mc-detail-media">
          <Gallery p={p} />
          <section style={{ marginTop: "2.5rem" }}>
            <h2 className="display-m" style={{ marginBottom: ".75rem" }}>Le bien</h2>
            <p style={{ whiteSpace: "pre-line", maxWidth: "56ch", margin: 0 }}>{p.description}</p>
            {p.amenities.length > 0 && <ul style={{ paddingLeft: "1.1rem" }}>{p.amenities.map((a) => <li key={a}>{a}</li>)}</ul>}
            <p style={{ color: "var(--muted)", fontSize: ".85rem" }}>Source : {p.source}. Surface, loyer et adresse exacte seront ajoutés avec l’agence.</p>
          </section>
          <section style={{ marginTop: "2.5rem" }}>
            <h2 className="display-m" style={{ marginBottom: ".75rem" }}>Autour de Sahloul</h2>
            <Map center={agency.officeLatLng} label="Sahloul, Sousse (zone approximative : adresse du bien non publiée)" />
          </section>
        </div>
        <aside className="mc-detail-panel">
          <p className="mc-card-meta">{USAGE_LABELS[p.usage]} · {TYPE_LABELS[p.propertyType]} · réf. {p.reference}</p>
          <h1 className="display-m" data-reveal="up">{p.title}</h1>
          <p className="mc-detail-price">{formatPrice(p)}</p>
          <p style={{ margin: "0 0 1.5rem", color: "var(--muted)" }}>{specLine(p)}</p>
          <div className="hair" style={{ paddingTop: "1.25rem" }}>
            <h2 style={{ fontSize: "1.4rem", marginBottom: ".75rem" }}>Visiter ce bien</h2>
            <ContactForm subject={`Bonjour, je souhaite visiter : ${p.title} (réf. ${p.reference}).`} />
          </div>
        </aside>
      </div>
    </article>
  );
}
