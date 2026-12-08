"use client";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";
import { company, formatPhone, telHref, whatsappHref } from "@/data/contact";
import { toMessage, validate, type FormErrors, type FormValues } from "@/lib/contact-form";

const empty: FormValues = { name: "", contact: "", service: "", message: "" };

export function Contact() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState("");

  const bind = (key: keyof FormValues) => ({
    id: `champ-${key}`,
    name: key,
    value: values[key],
    "aria-invalid": Boolean(errors[key]),
    "aria-describedby": errors[key] ? `${key}-erreur` : undefined,
    onChange: (e: { target: { value: string } }) => { setValues({ ...values, [key]: e.target.value }); setStatus(""); },
  });

  const error = (key: keyof FormValues) => errors[key] && <p id={`${key}-erreur`} className="msg-in mt-1 text-sm font-medium text-red-700">{errors[key]}</p>;

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) { (e.currentTarget.elements.namedItem(first) as HTMLElement).focus(); setStatus(""); return; }
    const channel = (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value");
    const text = toMessage(values);
    if (channel === "email") {
      window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(`Demande de devis : ${values.service}`)}&body=${encodeURIComponent(text)}`;
      setStatus("Votre message est préparé. Envoyez-le depuis votre application e-mail pour qu'il nous parvienne.");
    } else {
      window.open(whatsappHref(text), "_blank", "noopener,noreferrer");
      setStatus("Votre message est préparé. Appuyez sur Envoyer dans WhatsApp pour qu'il nous parvienne.");
    }
  }

  return (
    <section id="contact" className="py-20 lg:py-28">
      <div className="wrap grid gap-14 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
        <div>
          <h2 className="h2" data-reveal="title"><span>Parlons de votre projet.</span></h2>
          <ul className="mt-10 space-y-5 text-lg">
            <li className="flex gap-4"><MapPin className="mt-1 h-5 w-5 shrink-0 text-violet" aria-hidden="true" />{company.city}, {company.country}</li>
            {company.phones.map((p) => (
              <li key={p} className="flex gap-4"><Phone className="mt-1 h-5 w-5 shrink-0 text-violet" aria-hidden="true" /><a className="underline-offset-4 hover:underline" href={telHref(p)} aria-label={`Appeler le ${formatPhone(p)}`}>{formatPhone(p)}</a></li>
            ))}
            <li className="flex gap-4"><Mail className="mt-1 h-5 w-5 shrink-0 text-violet" aria-hidden="true" /><a className="break-all underline-offset-4 hover:underline" href={`mailto:${company.email}`}>{company.email}</a></li>
          </ul>
          <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="btn btn-violet mt-8"><MessageCircle className="h-5 w-5" aria-hidden="true" />Écrire sur WhatsApp</a>
        </div>
        <form noValidate onSubmit={submit} className="rounded-2xl bg-mist p-5 sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <div><label className="font-medium" htmlFor="champ-name">Nom et prénom</label><input className="field" autoComplete="name" maxLength={80} {...bind("name")} />{error("name")}</div>
            <div><label className="font-medium" htmlFor="champ-contact">Téléphone ou e-mail</label><input className="field" maxLength={100} {...bind("contact")} />{error("contact")}</div>
          </div>
          <div className="mt-5">
            <label className="font-medium" htmlFor="champ-service">Service recherché</label>
            <select className="field" {...bind("service")}>
              <option value="">Choisir un service</option>
              {["Graphisme", "Sérigraphie", "Imprimerie", "Autre demande"].map((s) => <option key={s}>{s}</option>)}
            </select>
            {error("service")}
          </div>
          <div className="mt-5"><label className="font-medium" htmlFor="champ-message">Description du projet</label><textarea className="field" rows={5} maxLength={1000} {...bind("message")} />{error("message")}</div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button type="submit" value="whatsapp" className="btn btn-orange">Préparer sur WhatsApp</button>
            <button type="submit" value="email" className="btn btn-line">Préparer un e-mail</button>
          </div>
          <p className="mt-4 text-sm">Rien n&apos;est envoyé depuis ce site : vous confirmez l&apos;envoi dans WhatsApp ou dans votre messagerie.</p>
          <p role="status" className="mt-3 font-medium text-violet">{status && <span key={status} className="msg-in block">{status}</span>}</p>
        </form>
      </div>
    </section>
  );
}
