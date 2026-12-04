// Verified agency facts (public Facebook page, 2026-12-02). See CLAUDE.md for sources.
export const agency = {
  name: "MERCI immobilier",
  short: "Merci",
  tagline: "Vente, achat et location de tout bien immobilier",
  city: "Sahloul, Sousse",
  country: "Tunisie",
  phoneDisplay: "25 706 557",
  phoneTel: "+21625706557",
  whatsapp: "21625706557",
  email: "merci.immo@gmail.com",
  facebook: "https://www.facebook.com/p/MERCI-immobilier-100077053279487/",
  // Approximate centre of the Sahloul quarter (not an exact office pin: address not published).
  officeLatLng: [35.8335, 10.5925] as [number, number],
  nav: [
    { href: "/biens/", label: "Les biens" },
    { href: "/biens/?usage=location", label: "Louer" },
    { href: "/biens/?usage=vente", label: "Acheter" },
    { href: "/proprietaires/", label: "Confier un bien" },
    { href: "/agence/", label: "L’agence" },
    { href: "/contact/", label: "Contact" },
  ],
};

export const waLink = (text?: string) =>
  `https://wa.me/${agency.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
