import { Play } from "lucide-react";
import Image from "next/image";
import { categoryLabels, type Work } from "@/data/portfolio";

export function PortfolioCard({ work, onOpen }: { work: Work; onOpen: (thumb: HTMLElement) => void }) {
  return (
    <li data-work={work.id} className="fade-in mb-5 break-inside-avoid">
      <button type="button" onClick={(e) => onOpen(e.currentTarget.querySelector<HTMLElement>("[data-thumb]")!)} aria-label={`${work.video ? "Lire la vidéo" : "Agrandir"} : ${work.title}`} className="group block w-full cursor-zoom-in text-left">
        <span data-thumb className="relative block overflow-hidden bg-white">
          <Image src={work.image} alt={work.alt} placeholder="blur" sizes="(min-width:1024px) 400px, (min-width:640px) 45vw, 50vw" className="h-auto w-full transition duration-500 group-hover:scale-105" />
          {work.video && (
            <span aria-hidden="true" className="absolute bottom-3 left-3 grid h-11 w-11 place-items-center rounded-full bg-orange text-ink"><Play className="h-5 w-5 fill-current" /></span>
          )}
        </span>
        <span className="mt-2 block font-display font-semibold leading-snug text-violet">{work.title}</span>
        <span className="block text-sm text-ink/75">{categoryLabels[work.category]}</span>
      </button>
    </li>
  );
}
