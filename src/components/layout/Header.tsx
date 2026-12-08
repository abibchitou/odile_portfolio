"use client";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { nav } from "@/data/contact";
import { Logo } from "./Logo";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("accueil");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      let current = nav[0].id;
      for (const { id } of nav) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) current = id;
      }
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = "contact";
      setActive(current);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const link = (id: string, label: string) => (
    <a
      href={`#${id}`}
      onClick={() => setOpen(false)}
      aria-current={active === id ? "location" : undefined}
      className="border-b-2 border-transparent py-2 font-medium hover:text-violet aria-[current]:border-orange aria-[current]:text-violet"
    >
      {label}
    </a>
  );

  return (
    <header className={`sticky top-0 z-40 bg-white transition-shadow ${scrolled || open ? "shadow-[0_1px_0_rgb(53_16_93/.15)]" : ""}`}>
      <div className={`wrap flex items-center justify-between gap-4 h-18`}>
        <a href="#accueil" aria-label="ODIA SERVICES PLUS, retour à l'accueil"><Logo /></a>
        <nav aria-label="Navigation principale" className="hidden items-center gap-7 lg:flex">
          {nav.map((n) => <span key={n.id}>{link(n.id, n.label)}</span>)}
          <a href="#contact" className="btn btn-orange">Demander un devis</a>
        </nav>
        <button type="button" className="grid h-11 w-11 place-items-center text-violet lg:hidden" aria-expanded={open} aria-controls="menu-mobile" aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
        <nav id="menu-mobile" aria-label="Navigation mobile" className={`transition-[opacity,transform,visibility] duration-200 ${open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"} absolute inset-x-0 top-full flex max-h-[calc(100dvh-4.5rem)] flex-col items-start gap-2 overflow-y-auto border-b border-violet/15 bg-white px-5 pb-6 text-lg sm:px-8 lg:hidden`}>
          {nav.map((n) => <span key={n.id}>{link(n.id, n.label)}</span>)}
          <a href="#contact" onClick={() => setOpen(false)} className="btn btn-orange mt-2 w-full">Demander un devis</a>
        </nav>
    </header>
  );
}
