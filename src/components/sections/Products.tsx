import Image from "next/image";
import { getWork } from "@/data/portfolio";
import { products } from "@/data/products";
import { whatsappHref } from "@/data/contact";

export function Products() {
  return (
    <section className="py-20 lg:py-28" aria-labelledby="titre-supports">
      <div className="wrap">
        <h2 id="titre-supports" className="h2" data-reveal="title"><span>Votre imagination, nos possibilités.</span></h2>
        <p className="mt-4 max-w-xl text-lg">Touchez un support pour nous en parler sur WhatsApp.</p>
        <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {products.map((p) => {
            const w = p.work ? getWork(p.work) : null;
            return (
              <li key={p.name}>
                <a href={whatsappHref(`Bonjour ODIA SERVICES PLUS, je suis intéressé(e) par : ${p.name}.`)} target="_blank" rel="noopener noreferrer" className="group block">
                  <span className={`relative grid aspect-square place-items-center overflow-hidden ${w ? "bg-mist" : "bg-violet text-white"}`}>
                    {w ? (
                      <Image src={w.image} alt={w.alt} fill placeholder="blur" sizes="(min-width:768px) 25vw, 50vw" className="object-cover transition duration-500 group-hover:scale-105" />
                    ) : (
                      <span aria-hidden="true" className="px-4 text-center font-display text-2xl font-semibold sm:text-3xl">Sur demande</span>
                    )}
                  </span>
                  <span className="mt-2 block font-display text-lg font-semibold text-violet group-hover:underline">{p.name}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
