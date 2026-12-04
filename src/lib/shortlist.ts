"use client";
import { useEffect, useState, useCallback } from "react";
const KEY = "mc:shortlist"; // prefixed so no two ORION sites share storage (playbook §8.3)
const read = (): string[] => { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; } };
export function useShortlist() {
  const [list, setList] = useState<string[]>([]);
  useEffect(() => {
    const sync = () => setList(read());
    sync();
    window.addEventListener("mc:shortlist", sync);
    return () => window.removeEventListener("mc:shortlist", sync);
  }, []);
  const toggle = useCallback((ref: string) => {
    const cur = read();
    localStorage.setItem(KEY, JSON.stringify(cur.includes(ref) ? cur.filter((r) => r !== ref) : [...cur, ref]));
    window.dispatchEvent(new Event("mc:shortlist"));
  }, []);
  return { list, toggle };
}
