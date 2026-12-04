import type { Filters } from "./properties";
const USAGES = ["vente", "location"], SORTS = ["recent", "price-asc", "price-desc"];
export function parseQuery(sp: URLSearchParams): Filters {
  const u = sp.get("usage"), s = sp.get("sort"), r = Number(sp.get("rooms")), p = Number(sp.get("page"));
  return {
    usage: USAGES.includes(u ?? "") ? (u as Filters["usage"]) : undefined,
    type: sp.get("type") || undefined,
    rooms: r > 0 ? r : undefined,
    sort: SORTS.includes(s ?? "") ? (s as Filters["sort"]) : undefined,
    page: p > 1 ? p : undefined,
    view: sp.get("view") === "list" ? "list" : undefined,
  };
}
export function buildQuery(f: Filters) {
  const sp = new URLSearchParams();
  if (f.usage) sp.set("usage", f.usage);
  if (f.type) sp.set("type", f.type);
  if (f.rooms) sp.set("rooms", String(f.rooms));
  if (f.sort && f.sort !== "recent") sp.set("sort", f.sort);
  if (f.page && f.page > 1) sp.set("page", String(f.page));
  if (f.view === "list") sp.set("view", "list");
  const s = sp.toString();
  return s ? `?${s}` : "";
}
