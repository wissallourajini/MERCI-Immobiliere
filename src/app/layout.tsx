import type { Metadata, Viewport } from "next";
import { Antonio, Figtree } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Cursor } from "@/components/Cursor";
import { PageCurtain } from "@/components/PageCurtain";
import { MerciDock } from "@/components/MerciDock";
import { Intro } from "@/components/Intro";
import { Reveals } from "@/components/Reveals";

const display = Antonio({ subsets: ["latin"], weight: "400", variable: "--font-display", display: "swap" });
const ui = Figtree({ subsets: ["latin"], variable: "--font-ui", display: "swap" });

export const metadata: Metadata = {
  title: { default: "MERCI immobilier — Agence immobilière à Sahloul, Sousse", template: "%s — MERCI immobilier" },
  description: "Vente, achat et location de tout bien immobilier à Sahloul, Sousse. Démonstration ORION.",
  robots: { index: false, follow: false }, // demo: stays noindex (playbook §7.18.1)
};
export const viewport: Viewport = { themeColor: "#0d2e2a" };

// Runs before paint: motion preference + once-per-session intro flag.
const prePaint = `(function(){try{var d=document.documentElement;
var r=matchMedia('(prefers-reduced-motion: reduce)').matches;d.dataset.motion=r?'reduced':'full';
if(!r&&!sessionStorage.getItem('mc:intro')&&location.pathname==='/'){d.dataset.intro='1'}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${display.variable} ${ui.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: prePaint }} /></head>
      <body>
        <a className="skip" href="#main">Aller au contenu</a>
        <Intro />
        <SmoothScroll />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MerciDock />
        <Cursor />
        <PageCurtain />
        <Reveals />
      </body>
    </html>
  );
}
