"use client";
import Link from "next/link";
import { formatPrice, specLine, TYPE_LABELS, USAGE_LABELS, type Property } from "@/lib/properties";
import { useShortlist } from "@/lib/shortlist";

// Listing presentation: an index table; a photo follows the row on hover (stacked below on touch).
export function PropertyIndex({ items }: { items: Property[] }) {
  const { list, toggle } = useShortlist();
  return (
    <ol className="mc-index">
      {items.map((p) => {
        const kept = list.includes(p.reference);
        return (
          <li key={p.reference} className="mc-row" data-cursor="Voir">
            <span className="ref">{p.reference.replace("DEMO-", "")}</span>
            <div>
              <h3><Link href={`/biens/${p.slug}/`}>{p.title}</Link></h3>
              <p style={{ margin: ".4rem 0 0", color: "var(--muted)" }}>{USAGE_LABELS[p.usage]} · {TYPE_LABELS[p.propertyType] ?? "Autre"}{p.city ? ` · ${p.city}` : ""}</p>
            </div>
            <span className="col-price">{formatPrice(p)}</span>
            <span className="col-spec">{specLine(p)}</span>
            <button className="mc-shortlist" style={{ width: "auto", minWidth: 44, padding: "0 .6rem" }} aria-pressed={kept}
              aria-label={kept ? `Retirer ${p.title} de la sélection` : `Garder ${p.title} dans la sélection`} onClick={() => toggle(p.reference)}>
              {kept ? "Gardé" : "Merci"}
            </button>
            <div className="thumb" aria-hidden="true"><img src={p.images[0].src} alt="" width={p.images[0].w} height={p.images[0].h} loading="lazy" /></div>
          </li>
        );
      })}
    </ol>
  );
}
