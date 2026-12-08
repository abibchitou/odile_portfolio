import { company, formatPhone, nav, socials, telHref } from "@/data/contact";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-[#1f0838] py-14 text-white/85">
      <div className="wrap grid gap-10 md:grid-cols-3">
        <div>
          <Logo light />
          <p className="mt-4 font-display text-xl text-white">{company.slogan}</p>
          <p className="mt-2 max-w-sm">Graphisme, sérigraphie et imprimerie à {company.city}, au {company.country}.</p>
        </div>
        <nav aria-label="Pied de page">
          <ul className="space-y-2">{nav.map((n) => <li key={n.id}><a className="hover:text-orange" href={`#${n.id}`}>{n.label}</a></li>)}</ul>
        </nav>
        <address className="space-y-2 not-italic">
          <p>{company.city}, {company.country}</p>
          {company.phones.map((p) => <p key={p}><a className="hover:text-orange" href={telHref(p)}>{formatPhone(p)}</a></p>)}
          <p><a className="break-all hover:text-orange" href={`mailto:${company.email}`}>{company.email}</a></p>
          {socials.map((s) => <p key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></p>)}
        </address>
      </div>
      <p className="wrap mt-10 text-sm text-white/65">© {new Date().getFullYear()} {company.name}. Tous droits réservés.</p>
    </footer>
  );
}
