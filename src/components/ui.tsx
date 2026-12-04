"use client";
import { useEffect, useId, useRef, useState } from "react";

export type Opt = { value: string; label: string };

export function Segmented({ label, value, options, onChange }: { label: string; value: string; options: Opt[]; onChange: (v: string) => void }) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const move = (e: React.KeyboardEvent, i: number) => {
    const n = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : null;
    if (n === null) return;
    e.preventDefault();
    const j = (n + options.length) % options.length; refs.current[j]?.focus(); onChange(options[j].value);
  };
  return (
    <div className="mc-field"><span>{label}</span>
      <div className="mc-seg" role="radiogroup" aria-label={label}>
        {options.map((o, i) => (
          <button key={o.value} ref={(el) => { refs.current[i] = el; }} type="button" role="radio" aria-checked={o.value === value}
            tabIndex={o.value === value ? 0 : -1} onClick={() => onChange(o.value)} onKeyDown={(e) => move(e, i)}>{o.label}</button>
        ))}
      </div>
    </div>
  );
}

export function CustomSelect({ label, value, options, onChange }: { label: string; value: string; options: Opt[]; onChange: (v: string) => void }) {
  const id = useId(); const [open, setOpen] = useState(false); const [act, setAct] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const cur = options.find((o) => o.value === value) ?? options[0];
  useEffect(() => {
    const out = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", out); return () => document.removeEventListener("pointerdown", out);
  }, []);
  const key = (e: React.KeyboardEvent) => {
    if (!open && ["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) { e.preventDefault(); setAct(Math.max(0, options.indexOf(cur))); setOpen(true); return; }
    if (!open) return;
    if (e.key === "ArrowDown") { e.preventDefault(); setAct((a) => Math.min(options.length - 1, a + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setAct((a) => Math.max(0, a - 1)); }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onChange(options[act].value); setOpen(false); }
    else if (e.key === "Escape" || e.key === "Tab") setOpen(false);
  };
  return (
    <div className="mc-field"><span id={`${id}-l`}>{label}</span>
      <div className="mc-select" ref={box}>
        <button type="button" role="combobox" aria-haspopup="listbox" aria-expanded={open} aria-controls={`${id}-o`}
          aria-labelledby={`${id}-l`} aria-activedescendant={open ? `${id}-${act}` : undefined}
          onClick={() => { setAct(Math.max(0, options.indexOf(cur))); setOpen(!open); }} onKeyDown={key}>
          <span>{cur.label}</span><span aria-hidden="true">{open ? "−" : "+"}</span>
        </button>
        {open && (
          <ul id={`${id}-o`} role="listbox" aria-labelledby={`${id}-l`}>
            {options.map((o, i) => (
              <li key={o.value} id={`${id}-${i}`} role="option" aria-selected={o.value === value} data-active={i === act ? 1 : 0}
                onPointerEnter={() => setAct(i)} onClick={() => { onChange(o.value); setOpen(false); }}>{o.label}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export function Pagination({ page, pages, onPage }: { page: number; pages: number; onPage: (p: number) => void }) {
  if (pages <= 1) return null;
  return (
    <nav aria-label="Pagination" style={{ display: "flex", gap: ".5rem", marginTop: "2rem" }}>
      <button className="mc-pill" disabled={page <= 1} onClick={() => onPage(page - 1)}>Précédent</button>
      <span style={{ alignSelf: "center" }}>Page {page} / {pages}</span>
      <button className="mc-pill" disabled={page >= pages} onClick={() => onPage(page + 1)}>Suivant</button>
    </nav>
  );
}
