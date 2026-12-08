"use client";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import { categoryLabels, type Work } from "@/data/portfolio";

type Props = { items: Work[]; index: number; onChange: (i: number) => void; onClose: () => void };

const control = "grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white/10 hover:bg-orange hover:text-ink";

/** <dialog> natif : piège le focus, ferme avec Échap et rend le focus à la vignette. */
export function PortfolioLightbox({ items, index, onChange, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const work = items[index];
  const go = (step: number) => onChange((index + step + items.length) % items.length);

  useLayoutEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label={work.title}
      onClose={onClose}
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onKeyDown={(e) => {
        if ((e.target as HTMLElement).tagName === "VIDEO") return;
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      <div className="flex h-full flex-col gap-3 p-4">
        <div className="flex justify-end">
          <button type="button" className={control} onClick={onClose} aria-label="Fermer"><X /></button>
        </div>
        <div className="flex min-h-0 flex-1 items-center justify-center">
          {work.video ? (
            <video key={work.id} src={work.video} poster={work.image.src} controls autoPlay muted playsInline className="h-full w-full object-contain [view-transition-name:media]" aria-label={work.alt} />
          ) : (
            <Image key={work.id} src={work.image} alt={work.alt} placeholder="blur" sizes="100vw" className="h-auto max-h-full w-auto max-w-full object-contain [view-transition-name:media]" />
          )}
        </div>
        <div className="flex items-center justify-between gap-4">
          <button type="button" className={control} onClick={() => go(-1)} aria-label="Réalisation précédente"><ChevronLeft /></button>
          <p className="text-center" aria-live="polite">
            <span className="block font-display text-lg font-semibold">{work.title}</span>
            <span className="block text-sm text-white/75">{categoryLabels[work.category]}, {index + 1} sur {items.length}</span>
            {work.description && <span className="block text-sm">{work.description}</span>}
          </p>
          <button type="button" className={control} onClick={() => go(1)} aria-label="Réalisation suivante"><ChevronRight /></button>
        </div>
      </div>
    </dialog>
  );
}
