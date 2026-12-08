"use client";
import { useEffect, useRef } from "react";

const steps = [
  ["Prise de contact", "Vous nous décrivez votre besoin et nous le précisons ensemble."],
  ["Conception graphique", "Nous préparons le visuel adapté à votre support."],
  ["Validation du visuel", "Vous vérifiez la proposition et demandez vos ajustements."],
  ["Production et impression", "Une fois le visuel validé, nous passons à la fabrication."],
  ["Livraison", "Vous recevez votre commande selon les modalités convenues."],
];

export function Process() {
  const list = useRef<HTMLOListElement>(null);

  // La ligne suit le défilement ; sans JavaScript ou sans mouvement, toutes les étapes sont actives.
  useEffect(() => {
    const ol = list.current;
    if (!ol || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const { top, height } = ol.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.85 - top) / (height + vh * 0.25)));
      ol.style.setProperty("--p", String(p));
      Array.from(ol.querySelectorAll("li")).forEach((li, i) => li.toggleAttribute("data-todo", p < i / steps.length + 0.02));
    };
    const onScroll = () => { frame ||= requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section className="border-t border-violet/10 py-20 lg:py-28" aria-labelledby="titre-processus">
      <div className="wrap">
        <h2 id="titre-processus" className="h2" data-reveal="title"><span>De votre idée à sa réalisation.</span></h2>
        <ol ref={list} className="relative mt-12 grid gap-8 pl-6 [--p:1] lg:grid-cols-5 lg:gap-5 lg:pl-0 lg:pt-6">
          <span aria-hidden="true" className="absolute inset-y-0 left-0 w-0.5 bg-violet/15 lg:inset-x-0 lg:bottom-auto lg:h-0.5 lg:w-auto" />
          <span aria-hidden="true" className="absolute inset-y-0 left-0 w-0.5 origin-top [transform:scaleY(var(--p))] bg-orange lg:inset-x-0 lg:bottom-auto lg:h-0.5 lg:w-auto lg:origin-left lg:[transform:scaleX(var(--p))]" />
          {steps.map(([title, text], i) => (
            <li key={title} className="group grid grid-cols-[auto_1fr] gap-x-5 lg:block">
              <span aria-hidden="true" className="row-span-2 font-display text-5xl font-bold leading-none text-orange transition-colors duration-300 group-data-[todo]:text-violet/25">{i + 1}</span>
              <h3 className="text-xl font-semibold text-violet lg:mt-4">{title}</h3>
              <p className="mt-1">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
