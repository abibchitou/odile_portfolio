import { MessageCircle } from "lucide-react";
import { whatsappHref } from "@/data/contact";

export function CTA() {
  return (
    <section className="bg-violet py-24 text-white lg:py-32" aria-labelledby="titre-cta">
      <div className="wrap text-center">
        <h2 id="titre-cta" data-reveal="title" className="mx-auto max-w-4xl text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"><span>Vous avez une idée ?</span> <span>Donnons-lui vie.</span></h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-white/85">Que ce soit pour une création graphique ou une impression personnalisée, parlons de votre projet.</p>
        <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="btn btn-orange mt-9"><MessageCircle className="h-5 w-5" aria-hidden="true" />Discuter de mon projet</a>
      </div>
    </section>
  );
}
