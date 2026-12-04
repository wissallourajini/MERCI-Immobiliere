"use client";
import { Suspense, useMemo } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { getProperties, typeOptions } from "@/lib/properties";
import { buildQuery, parseQuery } from "@/lib/filters";
import { CustomSelect, Pagination, Segmented } from "./ui";
import { PropertyIndex } from "./PropertyIndex";
import { PropertyGrid } from "./PropertyGrid";
import { waLink } from "@/lib/agency";

function Inner() {
  const sp = useSearchParams(), router = useRouter(), path = usePathname();
  const f = useMemo(() => parseQuery(new URLSearchParams(sp.toString())), [sp]);
  const res = getProperties(f);
  const set = (patch: Partial<typeof f>) => router.replace(`${path}${buildQuery({ ...f, page: 1, ...patch })}`, { scroll: false });
  return (
    <>
      <div style={{ display: "grid", gap: "1.5rem", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", alignItems: "end", marginBottom: "2.5rem" }}>
        <Segmented label="Je cherche à" value={f.usage ?? ""} onChange={(v) => set({ usage: (v || undefined) as typeof f.usage })}
          options={[{ value: "", label: "Tout voir" }, { value: "location", label: "Louer" }, { value: "vente", label: "Acheter" }]} />
        <CustomSelect label="Type de bien" value={f.type ?? ""} onChange={(v) => set({ type: v || undefined })}
          options={[{ value: "", label: "Tous les types" }, ...typeOptions()]} />
        <CustomSelect label="Pièces" value={String(f.rooms ?? "")} onChange={(v) => set({ rooms: v ? Number(v) : undefined })}
          options={[{ value: "", label: "Indifférent" }, { value: "1", label: "S+1 et plus" }, { value: "2", label: "S+2 et plus" }, { value: "3", label: "S+3 et plus" }]} />
        <Segmented label="Affichage" value={f.view ?? "grid"} onChange={(v) => set({ view: v === "list" ? "list" : undefined })}
          options={[{ value: "grid", label: "Grille" }, { value: "list", label: "Liste" }]} />
        <CustomSelect label="Trier par" value={f.sort ?? "recent"} onChange={(v) => set({ sort: v as typeof f.sort })}
          options={[{ value: "recent", label: "Plus récents" }, { value: "price-asc", label: "Prix croissant" }, { value: "price-desc", label: "Prix décroissant" }]} />
      </div>
      <p aria-live="polite" style={{ margin: "0 0 1rem" }}>{res.total === 0 ? "Aucun bien ne correspond pour l’instant." : `${res.total} bien${res.total > 1 ? "s" : ""} en ligne.`}</p>
      {res.total > 0 ? (f.view === "list" ? <PropertyIndex items={res.items} /> : <PropertyGrid items={res.items} />) : (
        <p><a className="mc-link" href={waLink("Bonjour, je cherche un bien (merci de me recontacter).")} target="_blank" rel="noopener noreferrer">Dites-nous ce que vous cherchez →</a></p>
      )}
      <Pagination page={res.page} pages={res.pages} onPage={(p) => router.replace(`${path}${buildQuery({ ...f, page: p })}`)} />
    </>
  );
}
export function Explorer() { return <Suspense fallback={<p>Chargement des biens…</p>}><Inner /></Suspense>; }
