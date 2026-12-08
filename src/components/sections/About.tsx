import Image from "next/image";
import portrait from "@/assets/realisations/portrait-odile.jpg";

export function About() {
  return (
    <section id="a-propos" className="bg-mist py-20 lg:py-28">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[1.25fr_.75fr] lg:gap-24">
        <div>
          <h2 className="h2" data-reveal="title"><span>La créativité au service de votre communication.</span></h2>
          <div className="mt-8 max-w-2xl space-y-4 text-lg leading-relaxed">
            <p>ODIA SERVICES PLUS est une entreprise d&apos;Abomey-Calavi spécialisée dans le graphisme, la sérigraphie et l&apos;imprimerie.</p>
            <p>Ces trois métiers se complètent : le visuel est conçu en pensant au support qui le recevra, puis imprimé ou appliqué sur ce support. Vous gardez un seul interlocuteur, de l&apos;idée à l&apos;objet fini.</p>
          </div>
          <dl className="mt-10 grid max-w-2xl gap-6 sm:grid-cols-3">
            {[
              ["Notre vision", "Donner une forme concrète et soignée à vos idées."],
              ["Notre approche", "Comprendre le besoin, puis faire valider le visuel avant de produire."],
              ["Notre engagement", "Écouter et vous conseiller sur le support adapté."],
            ].map(([t, d]) => (
              <div key={t} className="border-t-2 border-orange pt-3">
                <dt className="font-display text-lg font-semibold text-violet">{t}</dt>
                <dd className="mt-1">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
        <figure className="mx-auto w-full max-w-sm">
          <div className="crop" data-reveal="wipe-right"><div><Image src={portrait} alt="Portrait d'Odile GNANSOUNOU, responsable d'ODIA SERVICES PLUS" placeholder="blur" sizes="(min-width:640px) 384px, 90vw" className="h-auto w-full" /></div></div>
          <figcaption className="mt-4 font-medium text-violet">Odile GNANSOUNOU, responsable d&apos;ODIA SERVICES PLUS</figcaption>
        </figure>
      </div>
    </section>
  );
}
