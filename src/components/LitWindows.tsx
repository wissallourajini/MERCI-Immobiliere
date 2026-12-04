"use client";
import { useRef } from "react";
import { reducedMotion } from "@/lib/gsap";

// Signature feature: a grid of windows that light up under the pointer (or the finger).
export function LitWindows() {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    if (reducedMotion()) return;
    const r = ref.current!.getBoundingClientRect();
    ref.current!.style.setProperty("--mx", `${e.clientX - r.left}px`);
    ref.current!.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div ref={ref} onPointerMove={move} aria-hidden="true" style={{ position: "absolute", inset: 0, overflow: "hidden", ["--mx" as string]: "70%", ["--my" as string]: "40%" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(246,243,236,.16) 1px, transparent 1px), linear-gradient(90deg, rgba(246,243,236,.16) 1px, transparent 1px)", backgroundSize: "46px 58px", maskImage: "radial-gradient(circle 260px at var(--mx) var(--my), #000, transparent)", WebkitMaskImage: "radial-gradient(circle 260px at var(--mx) var(--my), #000, transparent)" }} />
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(var(--brass) 0 0)", backgroundSize: "14px 22px", backgroundRepeat: "space", maskImage: "radial-gradient(circle 190px at var(--mx) var(--my), #000, transparent)", WebkitMaskImage: "radial-gradient(circle 190px at var(--mx) var(--my), #000, transparent)", opacity: .85 }} />
    </div>
  );
}
