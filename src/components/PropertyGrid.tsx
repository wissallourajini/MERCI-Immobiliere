"use client";
import Link from "next/link";
import { formatPrice, specLine, TYPE_LABELS, USAGE_LABELS, type Property } from "@/lib/properties";
import { useShortlist } from "@/lib/shortlist";

// Grid presentation (default on the listing page): hairline-framed cards, photo on top.
export function PropertyGrid({ items, extra }: { items: Property[]; extra?: React.ReactNode }) {
  const { list, toggle } = useShortlist();
  return (
    <ul className="mc-grid">
      {items.map((p) => {
        const kept = list.includes(p.reference);
        return (
          <li key={p.reference} className="mc-card" data-cursor="Voir">
            <Link href={`/biens/${p.slug}/`} className="mc-card-photo" aria-label={p.title}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.images[0].src} alt={p.images[0].alt} width={p.images[0].w} height={p.images[0].h} loading="lazy" />
              <span className="mc-card-tag">{USAGE_LABELS[p.usage]}</span>
            </Link>
            <div className="mc-card-body">
              <p className="mc-card-meta">{TYPE_LABELS[p.propertyType] ?? "Autre"}{p.city ? ` · ${p.city}` : ""} · réf. {p.reference.replace("DEMO-", "")}</p>
              <h3><Link href={`/biens/${p.slug}/`}>{p.title}</Link></h3>
              <p className="mc-card-spec">{specLine(p)}</p>
              <div className="mc-card-foot">
                <strong>{formatPrice(p)}</strong>
                <button className="mc-shortlist" style={{ width: "auto", minWidth: 44, padding: "0 .6rem" }} aria-pressed={kept}
                  aria-label={kept ? `Retirer ${p.title} de la sélection` : `Garder ${p.title} dans la sélection`} onClick={() => toggle(p.reference)}>
                  {kept ? "Gardé" : "Merci"}
                </button>
              </div>
            </div>
          </li>
        );
      })}
      {extra}
    </ul>
  );
}
