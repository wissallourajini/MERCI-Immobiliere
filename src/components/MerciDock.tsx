"use client";
import { useShortlist } from "@/lib/shortlist";
import { getAll } from "@/lib/properties";
import { waLink } from "@/lib/agency";

// Signature feature: the "merci" shortlist, sent to the agency as one WhatsApp message.
export function MerciDock() {
  const { list, toggle } = useShortlist();
  const items = getAll().filter((p) => list.includes(p.reference));
  const msg = `Bonjour, voici les biens qui m’intéressent :\n${items.map((p) => `• ${p.title} (réf. ${p.reference})`).join("\n")}`;
  return (
    <div className="mc-dock" data-on={items.length ? "1" : "0"} role="status" aria-live="polite" inert={!items.length}>
      <span>{items.length} bien{items.length > 1 ? "s" : ""} gardé{items.length > 1 ? "s" : ""}</span>
      <a className="mc-pill" data-solid href={waLink(msg)} target="_blank" rel="noopener noreferrer" style={{ background: "var(--brass)", color: "var(--ink)", borderColor: "var(--brass)" }}>Envoyer sur WhatsApp</a>
      <button className="mc-pill" onClick={() => items.forEach((p) => toggle(p.reference))} style={{ background: "transparent", color: "inherit" }}>Vider</button>
    </div>
  );
}
