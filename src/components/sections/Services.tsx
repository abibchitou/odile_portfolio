import Image from "next/image";
import { getWork } from "@/data/portfolio";
import { services } from "@/data/services";

export function Services() {
  return (
    <section id="services" className="py-20 lg:py-28">
      <div className="wrap">
        <h2 className="h2 max-w-3xl" data-reveal="title"><span>Des solutions créatives pour tous vos projets.</span></h2>
        <div className="mt-16 space-y-20 lg:space-y-28">
          {services.map((s, i) => {
            const w = getWork(s.work);
            return (
              <article key={s.id} className="grid items-center gap-10 md:grid-cols-2 lg:gap-20">
                <div data-reveal={i % 2 ? "wipe-left" : "wipe-right"} className={`crop ${i % 2 ? "md:order-2" : ""}`}>
                  <div className="group relative aspect-[4/3] overflow-hidden bg-mist">
                    <Image src={w.image} alt={w.alt} fill placeholder="blur" sizes="(min-width:768px) 45vw, 90vw" className={`object-cover transition duration-700 group-hover:scale-105 ${s.id === "graphisme" ? "object-top" : ""}`} />
                  </div>
                </div>
                <div>
                  <h3 className="text-3xl font-semibold text-violet sm:text-4xl">{s.title}</h3>
                  <p className="mt-4 max-w-lg text-lg">{s.text}</p>
                  <ul className="mt-6 grid gap-x-6 sm:grid-cols-2">
                    {s.items.map((item) => <li key={item} className="border-b border-violet/15 py-2.5">{item}</li>)}
                  </ul>
                  <a href="#realisations" data-filter={s.id} className="btn btn-line mt-8">Voir les réalisations<span className="sr-only"> en {s.title.toLowerCase()}</span></a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
