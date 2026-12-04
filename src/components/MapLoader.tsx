"use client";
import dynamic from "next/dynamic";
export const Map = dynamic(() => import("./AreaMap").then((m) => m.AreaMap), { ssr: false, loading: () => <div className="mc-map" /> });
