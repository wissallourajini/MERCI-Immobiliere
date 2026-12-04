"use client";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, useGSAP, reducedMotion } from "@/lib/gsap";

// One motion signature: masks open upward (clip-path), text rises. expo-out, 0.9–1.1s.
export function Reveals() {
  const path = usePathname();
  useGSAP(() => {
    if (reducedMotion()) return;
    const t = setTimeout(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        const kind = el.dataset.reveal;
        const from = kind === "mask" ? { clipPath: "inset(100% 0 0 0)" } : { y: 48, opacity: 0 };
        gsap.from(el, { ...from, duration: 1.05, ease: "expo.out", clearProps: "clipPath,opacity,transform",
          scrollTrigger: { trigger: el, start: "top 88%", once: true } });
      });
      ScrollTrigger.refresh();
    }, 80);
    return () => { clearTimeout(t); };
  }, { dependencies: [path], revertOnUpdate: true });
  return null;
}
