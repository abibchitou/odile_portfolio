import Image from "next/image";
import type { CSSProperties } from "react";
import { getWork } from "@/data/portfolio";

const tiles = [
  { id: "parfumerie", box: "col-span-4 row-span-4" },
  { id: "casquette", box: "col-span-2 row-span-3" },
  { id: "badges", box: "col-span-2 row-span-3" },
  { id: "trophee", box: "col-span-2 row-span-2" },
  { id: "jus", box: "col-span-2 row-span-2" },
];

function RegistrationMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" className="hero-registration h-9 w-9 shrink-0 text-orange" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="20" cy="20" r="11" /><circle cx="20" cy="20" r="4" fill="currentColor" /><path d="M20 0v40M0 20h40" />
    </svg>
  );
}

export function Hero() {
  return (
    <section id="accueil" className="wrap grid items-center gap-12 py-10 lg:min-h-[calc(100dvh-4.5rem)] lg:grid-cols-[1.05fr_1fr] lg:py-14">
      <div>
        <h1 className="text-[clamp(3.25rem,13vw,7rem)] font-bold leading-[0.95] tracking-[-0.035em] text-violet">Donnez vie à vos idées.</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed sm:text-xl">Du graphisme à la sérigraphie, en passant par l&apos;impression, nous donnons forme à vos projets et valorisons votre image.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="#services" className="btn btn-orange">Découvrir nos services</a>
          <a href="#contact" className="btn btn-line">Nous contacter</a>
        </div>
        <p className="mt-10 flex items-center gap-3 text-sm font-medium text-violet">
          <RegistrationMark />
          <span>ODIA SERVICES PLUS — Votre créativité, notre savoir-faire.</span>
        </p>
      </div>
      <div className="crop hero-marks">
        <div className="grid aspect-square grid-cols-6 grid-rows-6 gap-2 sm:gap-3">
          {tiles.map(({ id, box }, i) => {
            const w = getWork(id);
            return (
              <a key={id} href="#realisations" style={{ "--i": i } as CSSProperties} className={`hero-tile group relative overflow-hidden bg-mist ${box}`}>
                <Image src={w.image} alt={w.alt} fill loading="eager" fetchPriority={i === 0 ? "high" : "auto"} placeholder="blur" sizes={i === 0 ? "(min-width:1024px) 32vw, 66vw" : "(min-width:1024px) 16vw, 33vw"} className="object-cover transition duration-500 group-hover:scale-105" />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
