export type FormValues = { name: string; contact: string; service: string; message: string };
export type FormErrors = Partial<Record<keyof FormValues, string>>;

export function validate(v: FormValues): FormErrors {
  const errors: FormErrors = {};
  const contact = v.contact.trim();
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
  const isPhone = /^\+?[\d\s().-]{8,20}$/.test(contact) && contact.replace(/\D/g, "").length >= 8;
  if (v.name.trim().length < 2) errors.name = "Indiquez votre nom et votre prénom.";
  if (!isEmail && !isPhone) errors.contact = "Indiquez un numéro de téléphone ou une adresse e-mail valide.";
  if (!v.service) errors.service = "Choisissez un service.";
  if (v.message.trim().length < 10) errors.message = "Décrivez votre projet en quelques mots (10 caractères minimum).";
  return errors;
}

export const toMessage = (v: FormValues) =>
  `Bonjour ODIA SERVICES PLUS,\n\nNom : ${v.name.trim()}\nContact : ${v.contact.trim()}\nService : ${v.service}\n\n${v.message.trim()}`;
