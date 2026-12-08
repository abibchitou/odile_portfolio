"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { transition } from "@/lib/transition";
import { categoryLabels, works, type Category } from "@/data/portfolio";
import { PortfolioCard } from "../ui/PortfolioCard";
import { PortfolioLightbox } from "../ui/PortfolioLightbox";

type Filter = "tout" | Category;
const filters: [Filter, string][] = [["tout", "Tout"], ...(Object.entries(categoryLabels) as [Category, string][])];
const STEP = 12;

export function Portfolio() {
  const [filter, setFilter] = useState<Filter>("tout");
  const [limit, setLimit] = useState(STEP);
  const [open, setOpen] = useState<number | null>(null);
  const items = filter === "tout" ? works : works.filter((w) => w.category === filter);

  const list = useRef<HTMLUListElement>(null);

  const card = (id: string) => list.current?.querySelector<HTMLElement>(`[data-work="${id}"]`);

  // Les vignettes ne sont nommées que le temps du filtrage, pour ne pas passer au-dessus de la visionneuse.
  const nameCards = (on: boolean) =>
    list.current?.querySelectorAll<HTMLElement>("[data-work]").forEach((el) => {
      el.style.viewTransitionName = on ? `work-${el.dataset.work}` : "";
      el.classList.remove("fade-in");
    });

  const choose = useCallback((f: Filter) => {
    nameCards(true);
    transition(() => { setFilter(f); setLimit(STEP); }, { after: () => nameCards(true), cleanup: () => nameCards(false) });
  }, []);

  // La vignette s'agrandit jusqu'à la visionneuse...
  const openAt = (i: number, thumb: HTMLElement) => {
    thumb.style.viewTransitionName = "media";
    transition(() => setOpen(i), { after: () => { thumb.style.viewTransitionName = ""; } });
  };

  // ...puis revient à sa place.
  const close = () => {
    const el = open === null ? null : card(items[open].id);
    const thumb = el?.querySelector<HTMLElement>("[data-thumb]");
    transition(() => setOpen(null), {
      after: () => {
        if (thumb) thumb.style.viewTransitionName = "media";
        el?.querySelector("button")?.focus({ preventScroll: true });
      },
      cleanup: () => { if (thumb) thumb.style.viewTransitionName = ""; },
    });
  };

  // Les liens « Voir les réalisations » des services activent le filtre correspondant.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const f = (e.target as Element).closest<HTMLElement>("[data-filter]")?.dataset.filter;
      if (f) choose(f as Filter);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [choose]);

  return (
    <section id="realisations" className="bg-mist py-20 lg:py-28">
      <div className="wrap">
        <h2 className="h2" data-reveal="title"><span>Découvrez notre savoir-faire.</span></h2>
        <p className="mt-4 max-w-xl text-lg">Chaque réalisation est une nouvelle occasion de donner forme à une idée.</p>
        <div role="group" aria-label="Filtrer les réalisations" className="mt-8 flex flex-wrap gap-2">
          {filters.map(([id, label]) => (
            <button key={id} type="button" aria-pressed={filter === id} onClick={() => choose(id)} className="min-h-11 rounded-full border border-violet/30 bg-white px-5 font-medium text-violet aria-pressed:border-violet aria-pressed:bg-violet aria-pressed:text-white">
              {label}
            </button>
          ))}
        </div>
        <ul ref={list} className="mt-10 columns-2 gap-4 sm:gap-5 lg:columns-3">
          {items.slice(0, limit).map((w, i) => <PortfolioCard key={w.id} work={w} onOpen={(thumb) => openAt(i, thumb)} />)}
        </ul>
        {items.length > limit && (
          <div className="mt-6 text-center">
            <button type="button" className="btn btn-violet" onClick={() => setLimit(limit + STEP)}>Voir plus de réalisations</button>
          </div>
        )}
      </div>
      {open !== null && <PortfolioLightbox items={items} index={open} onChange={setOpen} onClose={close} />}
    </section>
  );
}
