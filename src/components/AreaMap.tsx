"use client";
import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";

export function AreaMap({ center, label, zoom = 14 }: { center: [number, number]; label: string; zoom?: number }) {
  const el = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let map: import("leaflet").Map | undefined; let dead = false;
    (async () => {
      const L = (await import("leaflet")).default;
      if (dead || !el.current) return;
      map = L.map(el.current, { scrollWheelZoom: false }).setView(center, zoom);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "© OpenStreetMap" }).addTo(map);
      L.marker(center, { icon: L.divIcon({ className: "", html: '<div class="mc-pin"></div>', iconSize: [18, 18], iconAnchor: [9, 9] }), title: label })
        .addTo(map).bindPopup(label);
    })();
    return () => { dead = true; map?.remove(); };
  }, [center, label, zoom]);
  return <div ref={el} className="mc-map" role="region" aria-label={`Carte : ${label}`} />;
}
