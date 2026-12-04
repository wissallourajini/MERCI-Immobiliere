"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { gsap, reducedMotion } from "@/lib/gsap";

// Route change: a teal curtain covers the screen then lifts away from the top.
export function PageCurtain() {
  const ref = useRef<HTMLDivElement>(null);
  const path = usePathname();
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (reducedMotion() || !ref.current) return;
    gsap.fromTo(ref.current, { clipPath: "inset(0 0 0% 0)" }, { clipPath: "inset(100% 0 0 0)", duration: 0.9, ease: "expo.inOut" });
    window.scrollTo(0, 0);
  }, [path]);
  return <div ref={ref} className="mc-curtain" aria-hidden="true" />;
}
