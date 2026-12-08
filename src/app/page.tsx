import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { CTA } from "@/components/sections/CTA";
import { Hero } from "@/components/sections/Hero";
import { Portfolio } from "@/components/sections/Portfolio";
import { Process } from "@/components/sections/Process";
import { Products } from "@/components/sections/Products";
import { Services } from "@/components/sections/Services";
import { Reveal } from "@/components/ui/Reveal";
import { company, siteUrl } from "@/data/contact";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: company.name,
  slogan: company.slogan,
  url: siteUrl,
  email: company.email,
  telephone: company.phones.map((p) => `+229${p}`),
  address: { "@type": "PostalAddress", addressLocality: company.city, addressCountry: "BJ" },
};

export default function Home() {
  return (
    <>
      <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:bg-white focus:p-3">Aller au contenu</a>
      <Header />
      <main id="contenu">
        <Hero /><About /><Services /><Portfolio /><Products /><Process /><CTA /><Contact />
      </main>
      <Footer />
      <Reveal />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
