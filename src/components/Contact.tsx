import { useState } from 'react';
import type { FormEvent } from 'react';
import { MessageCircle, Instagram, MapPin, Clock, Mail, Send, CheckCircle2 } from 'lucide-react';
import { CONTACT, WHATSAPP_NUMBER_2, whatsappLink } from '@/content';
import { useReveal } from '@/hooks/useReveal';
import SectionHeading from '@/components/SectionHeading';

interface FormState {
  name: string;
  contact: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {};
  const name = values.name.trim();
  const contact = values.contact.trim();
  const message = values.message.trim();

  if (name.length < 2 || name.length > 100) {
    errors.name = 'Ingresá un nombre de entre 2 y 100 caracteres.';
  }
  const isEmail = contact.length <= 254 && isValidEmail(contact);
  const isPhone = contact.length <= 20 && /^\+?[\d\s()-]{7,20}$/.test(contact);
  if (!isEmail && !isPhone) {
    errors.contact = 'Ingresá un email válido o un teléfono de hasta 20 caracteres.';
  }
  if (message.length < 10 || message.length > 2000) {
    errors.message = 'La consulta debe tener entre 10 y 2000 caracteres.';
  }
  return errors;
}

export default function Contact() {
  const heading = useReveal<HTMLDivElement>();
  const body = useReveal<HTMLDivElement>();
  const [values, setValues] = useState<FormState>({ name: '', contact: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedVia, setSubmittedVia] = useState<'email' | 'whatsapp' | null>(null);

  const set = (field: keyof FormState) => (value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const emailOrPhone = values.contact.trim();
    const summary = `Hola, soy ${values.name.trim()}.\nContacto: ${emailOrPhone}\n\n${values.message.trim()}`;

    if (isValidEmail(emailOrPhone)) {
      const subject = `Consulta web de ${values.name.trim()}`;
      const gmailUrl = new URL('https://mail.google.com/mail/');
      gmailUrl.searchParams.set('view', 'cm');
      gmailUrl.searchParams.set('fs', '1');
      gmailUrl.searchParams.set('to', CONTACT.email);
      gmailUrl.searchParams.set('su', subject);
      gmailUrl.searchParams.set('body', summary);
      window.open(gmailUrl.toString(), '_blank', 'noopener,noreferrer');
      setSubmittedVia('email');
    } else {
      window.open(whatsappLink(summary), '_blank', 'noopener,noreferrer');
      setSubmittedVia('whatsapp');
    }
    setValues({ name: '', contact: '', message: '' });
  };

  const inputClass = (hasError: boolean) =>
    `w-full rounded-xl border bg-ink-950/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:outline-none focus:ring-1 ${
      hasError
        ? 'border-ember-500/70 focus:ring-ember-500/60'
        : 'border-white/10 focus:border-ember-400/60 focus:ring-ember-400/50'
    }`;

  return (
    <section id="contacto" className="relative bg-ink-900/40 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div ref={heading.ref} className={heading.className}>
          <SectionHeading
            eyebrow="Contacto"
            title="Hablemos de tu proyecto"
            description="Escribinos por WhatsApp o dejanos tu consulta a través del formulario."
          />
        </div>

        <div ref={body.ref} className={`${body.className} mt-16 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14`}>
          {/* Contact details */}
          <div className="space-y-4">
            <a
              href={whatsappLink('Hola, quisiera hacer una consulta.')}
              target={whatsappLink('Hola') === '#contacto' ? undefined : '_blank'}
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-white/8 bg-ink-900/70 p-5 transition-all duration-300 hover:border-ember-400/40"
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ember-400/10 text-ember-300">
                <MessageCircle className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">WhatsApp 1</p>
                <p className="text-sm text-slate-400">{CONTACT.whatsapp}</p>
              </div>
            </a>

            <a
              href={whatsappLink('Hola, quisiera hacer una consulta.', WHATSAPP_NUMBER_2)}
              className="group flex items-center gap-4 rounded-2xl border border-white/8 bg-ink-900/70 p-5 transition-all duration-300 hover:border-ember-400/40"
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ember-400/10 text-ember-300">
                <MessageCircle className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">WhatsApp 2</p>
                <p className="text-sm text-slate-400">{CONTACT.whatsapp2}</p>
              </div>
            </a>

            <a
              href={CONTACT.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-white/8 bg-ink-900/70 p-5 transition-all duration-300 hover:border-ember-400/40"
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ember-400/10 text-ember-300">
                <Instagram className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">Instagram</p>
                <p className="text-sm text-slate-400">@svslaser</p>
              </div>
            </a>

            <div className="flex items-center gap-4 rounded-2xl border border-white/8 bg-ink-900/70 p-5">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ember-400/10 text-ember-300">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">Ubicación</p>
                <p className="text-sm text-slate-400">{CONTACT.location}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-white/8 bg-ink-900/70 p-5">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ember-400/10 text-ember-300">
                <Clock className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">Horarios</p>
                {CONTACT.schedules.map((s) => (
                  <p key={s.days} className="text-sm text-slate-400">
                    {s.days}: {s.hours}
                  </p>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-white/8 bg-ink-900/70 p-5">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ember-400/10 text-ember-300">
                <Mail className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">Email</p>
                <a href={`mailto:${CONTACT.email}`} className="text-sm text-slate-400 transition-colors hover:text-ember-300">
                  {CONTACT.email}
                </a>
              </div>
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={onSubmit}
            noValidate
            className="rounded-3xl border border-white/8 bg-ink-900/70 p-6 sm:p-8"
            aria-label="Formulario de contacto"
          >
            <div className="space-y-5">
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-slate-200">
                  Nombre
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={values.name}
                  onChange={(e) => set('name')(e.target.value)}
                  placeholder="Tu nombre"
                  maxLength={100}
                  autoComplete="name"
                  className={inputClass(Boolean(errors.name))}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                />
                {errors.name && (
                  <p id="contact-name-error" className="mt-2 text-xs text-ember-400">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-channel" className="mb-2 block text-sm font-medium text-slate-200">
                  Email o teléfono
                </label>
                <input
                  id="contact-channel"
                  type="text"
                  value={values.contact}
                  onChange={(e) => set('contact')(e.target.value)}
                  placeholder="tu@email.com o +54 9 11..."
                  maxLength={254}
                  autoComplete="email tel"
                  className={inputClass(Boolean(errors.contact))}
                  aria-invalid={Boolean(errors.contact)}
                  aria-describedby={errors.contact ? 'contact-channel-error' : undefined}
                />
                {errors.contact && (
                  <p id="contact-channel-error" className="mt-2 text-xs text-ember-400">
                    {errors.contact}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-slate-200">
                  Tu consulta
                </label>
                <textarea
                  id="contact-message"
                  value={values.message}
                  onChange={(e) => set('message')(e.target.value)}
                  placeholder="Contanos qué necesitás..."
                  rows={5}
                  maxLength={2000}
                  className={`${inputClass(Boolean(errors.message))} resize-none`}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-2 text-xs text-ember-400">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-ember-400 px-6 py-3.5 text-sm font-semibold text-ink-950 transition-all duration-300 hover:bg-ember-300 hover:shadow-[0_0_32px_-8px_rgba(252,180,44,0.6)]"
              >
                <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                Enviar consulta
              </button>

              {submittedVia && (
                <p
                  className="flex items-center gap-2 rounded-xl border border-ember-400/30 bg-ember-400/10 px-4 py-3 text-sm text-ember-100"
                  role="status"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  {submittedVia === 'email'
                    ? 'Gmail se abrió con la consulta preparada. Revisala y enviala desde tu cuenta.'
                    : 'WhatsApp se abrió con la consulta preparada. Revisala y enviala desde la aplicación.'}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
