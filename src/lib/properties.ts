// The only door to listing data (playbook §7.7). Demo: JSON. Production: DB / API.
import raw from "@/data/properties.json";

export type Property = {
  reference: string; slug: string; title: string; description: string;
  usage: "vente" | "location"; propertyType: string;
  priceFinal?: number; surface?: number; rooms?: number; bathrooms?: number;
  isFurnished?: boolean; city?: string; latitude?: number; longitude?: number;
  amenities: string[]; images: { src: string; w: number; h: number; alt: string }[];
  publishedAt?: string; source?: string;
};

const all = raw as Property[];

export const TYPE_LABELS: Record<string, string> = {
  appartement: "Appartement", villa: "Étage de villa", bureau: "Bureau",
  local_commercial: "Local commercial", terrain: "Terrain", autre: "Autre",
};
export const USAGE_LABELS = { vente: "À vendre", location: "À louer" } as const;

export type Filters = {
  usage?: "vente" | "location"; type?: string; rooms?: number;
  sort?: "recent" | "price-asc" | "price-desc"; page?: number; view?: "grid" | "list";
};
export const PAGE_SIZE = 12;

export function getProperties(f: Filters = {}) {
  let list = all.filter((p) =>
    (!f.usage || p.usage === f.usage) && (!f.type || p.propertyType === f.type) && (!f.rooms || (p.rooms ?? 0) >= f.rooms));
  const price = (p: Property) => p.priceFinal ?? Infinity;
  if (f.sort === "price-asc") list = [...list].sort((a, b) => price(a) - price(b));
  else if (f.sort === "price-desc") list = [...list].sort((a, b) => (b.priceFinal ?? 0) - (a.priceFinal ?? 0));
  else list = [...list].sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""));
  const total = list.length, page = Math.max(1, f.page ?? 1);
  return { total, page, pages: Math.max(1, Math.ceil(total / PAGE_SIZE)), items: list.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE) };
}
export const getAll = () => all;
export const getProperty = (slug: string) => all.find((p) => p.slug === slug);
export const typeOptions = () => [...new Set(all.map((p) => p.propertyType))].map((v) => ({ value: v, label: TYPE_LABELS[v] ?? "Autre" }));

export function formatPrice(p: Property) {
  if (!p.priceFinal) return "Prix sur demande";
  const n = new Intl.NumberFormat("fr-FR").format(p.priceFinal).replace(/ /g, " ");
  return p.usage === "location" ? `${n} DT / mois` : `${n} DT`;
}
export const specLine = (p: Property) =>
  [p.rooms ? `S+${p.rooms}` : "", p.surface ? `${p.surface} m²` : "", p.isFurnished ? "Meublé" : ""].filter(Boolean).join(" · ");
