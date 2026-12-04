"use client";
import { useState } from "react";
import { z } from "zod";
import { waLink } from "@/lib/agency";

const schema = z.object({
  name: z.string().trim().min(2, "Indiquez votre nom."),
  phone: z.string().trim().regex(/^[+\d][\d\s.-]{6,}$/, "Indiquez un numéro valide."),
  message: z.string().trim().min(5, "Dites-nous en quelques mots votre projet."),
});

// Demo: no backend. The form opens a pre-filled WhatsApp message and says so; it never claims delivery.
export function ContactForm({ subject, dark }: { subject: string; dark?: boolean }) {
  const [errs, setErrs] = useState<Record<string, string>>({});
  const [opened, setOpened] = useState(false);
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (fd.website) return; // honeypot
    const r = schema.safeParse(fd);
    if (!r.success) { setErrs(Object.fromEntries(r.error.issues.map((i) => [String(i.path[0]), i.message]))); return; }
    setErrs({});
    const text = `${subject}\nNom : ${r.data.name}\nTéléphone : ${r.data.phone}\n\n${r.data.message}`;
    window.open(waLink(text), "_blank", "noopener,noreferrer");
    setOpened(true);
  };
  const field = (id: string, label: string, area?: boolean) => (
    <label key={id} className="mc-field" htmlFor={id}>{label}
      {area ? <textarea id={id} name={id} rows={4} className="mc-textarea" aria-invalid={!!errs[id]} aria-describedby={errs[id] ? `${id}-e` : undefined} />
        : <input id={id} name={id} className="mc-input" aria-invalid={!!errs[id]} aria-describedby={errs[id] ? `${id}-e` : undefined} autoComplete={id === "name" ? "name" : "tel"} />}
      {errs[id] && <span id={`${id}-e`} className="mc-err" role="alert">{errs[id]}</span>}
    </label>
  );
  return (
    <form onSubmit={submit} noValidate className={dark ? "chapter-dark" : ""} style={{ display: "grid", gap: "1.25rem" }}>
      {field("name", "Votre nom")}{field("phone", "Votre téléphone")}{field("message", "Votre message", true)}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px" }} />
      <button className="mc-pill" data-solid type="submit">Préparer le message WhatsApp</button>
      <p style={{ margin: 0, fontSize: ".9rem", opacity: .8 }} aria-live="polite">
        {opened ? "WhatsApp s’est ouvert avec votre message : envoyez-le depuis WhatsApp. Ce site de démonstration n’envoie rien lui-même."
          : "Démonstration : ce formulaire n’envoie rien par lui-même, il prépare un message WhatsApp."}
      </p>
    </form>
  );
}
