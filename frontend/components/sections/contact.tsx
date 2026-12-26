"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { contactTopics, site } from "@/lib/content";
import { cn } from "@/lib/utils";

type Errors = Partial<Record<"nome" | "email" | "telefone" | "consentimento", string>>;

function validate(data: FormData): Errors {
  const errors: Errors = {};
  const nome = String(data.get("nome") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  const telefone = String(data.get("telefone") ?? "").replace(/\D/g, "");
  if (nome.length < 3) errors.nome = "Informe seu nome completo.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Informe um e-mail válido, como nome@exemplo.com.";
  if (telefone.length < 10) errors.telefone = "Informe um telefone com DDD.";
  if (!data.get("consentimento"))
    errors.consentimento = "Para continuar, marque que você leu a Política de Privacidade.";
  return errors;
}

function maskPhone(value: string) {
  const d = value.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

/** Nada é enviado por aqui: a mensagem vai pronta para o WhatsApp do visitante. */
function whatsappUrl(data: FormData) {
  const get = (key: string) => String(data.get(key) ?? "").trim();
  const lines = [
    `Olá! Meu nome é ${get("nome")} e gostaria de agendar uma visita ao Reserva Imperiale.`,
    "",
    `Interesse: ${get("tipologia")}`,
    `E-mail: ${get("email")}`,
    `Telefone: ${get("telefone")}`,
  ];
  if (get("mensagem")) lines.push("", get("mensagem"));
  if (data.get("marketing")) lines.push("", "Quero receber novidades sobre lançamentos da Atelier.");
  return `${site.whatsappLink}?text=${encodeURIComponent(lines.join("\n"))}`;
}

function Field({
  id,
  label,
  error,
  className,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-caption font-semibold">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-caption text-error">
          {error}
        </p>
      )}
    </div>
  );
}

const contactLink = "inline-flex min-h-11 items-center underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current";
const checkbox = "-mt-0.5 size-6 shrink-0 accent-accent";

export function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [url, setUrl] = useState<string | null>(null);
  const [phone, setPhone] = useState("");

  useEffect(() => {
    if (url) doneRef.current?.focus();
  }, [url]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const found = validate(data);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    const link = whatsappUrl(data);
    window.open(link, "_blank", "noopener,noreferrer");
    setUrl(link);
  }

  /** Depois da primeira tentativa, o erro some assim que o campo é corrigido. */
  function handleChange(event: FormEvent<HTMLFormElement>) {
    if (Object.keys(errors).length === 0) return;
    const current = validate(new FormData(event.currentTarget));
    setErrors((prev) =>
      Object.fromEntries(Object.entries(prev).filter(([key]) => key in current)) as Errors,
    );
  }

  const errorProps = (key: keyof Errors) => ({
    "aria-invalid": Boolean(errors[key]),
    "aria-describedby": errors[key] ? `${key}-error` : undefined,
  });

  return (
    <section id="contato" aria-labelledby="contato-title" className="on-dark unfold section bg-ink">
      <div className="shell grid gap-x-16 gap-y-14 lg:grid-cols-[5fr_7fr]">
        <div>
          <SectionHeading
            id="contato-title"
            title={
              <>
                Vamos conversar <em>sobre o seu endereço.</em>
              </>
            }
            lead="Um consultor retorna em até um dia útil para agendar sua visita ao decorado, presencial ou por vídeo."
          />
          <ul data-reveal className="mt-8 [--i:3]">
            <li>
              <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`} className={contactLink}>
                {site.phone}
              </a>
            </li>
            <li>
              <a href={site.whatsappLink} target="_blank" rel="noopener noreferrer" className={contactLink}>
                WhatsApp {site.whatsapp}
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className={contactLink}>
                {site.email}
              </a>
            </li>
          </ul>
        </div>

        <div data-reveal>
          {url && (
            <div className="rise-in">
              <h3 ref={doneRef} tabIndex={-1} className="text-title outline-none">
                Falta só enviar.
              </h3>
              <p className="mt-5 max-w-[34rem] text-lead text-fg-2">
                Abrimos o WhatsApp em outra aba com a sua mensagem pronta. Toque em enviar por lá
                para que um consultor receba o pedido.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  Abrir o WhatsApp de novo
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
                <button type="button" className="btn btn-secondary" onClick={() => setUrl(null)}>
                  Editar os dados
                </button>
              </div>
            </div>
          )}

          <form
            ref={formRef}
            noValidate
            hidden={Boolean(url)}
            onSubmit={handleSubmit}
            onChange={handleChange}
            aria-labelledby="contato-title"
            className={cn("grid gap-x-5 gap-y-6 md:grid-cols-2", url && "hidden")}
          >
            <Field id="nome" label="Nome completo" error={errors.nome}>
              <input id="nome" name="nome" type="text" autoComplete="name" required className="field" {...errorProps("nome")} />
            </Field>
            <Field id="email" label="E-mail" error={errors.email}>
              <input id="email" name="email" type="email" autoComplete="email" required className="field" {...errorProps("email")} />
            </Field>
            <Field id="telefone" label="Telefone com DDD" error={errors.telefone}>
              <input
                id="telefone"
                name="telefone"
                type="tel"
                autoComplete="tel-national"
                required
                value={phone}
                onChange={(e) => setPhone(maskPhone(e.target.value))}
                placeholder="(11) 90000-0000"
                className="field"
                {...errorProps("telefone")}
              />
            </Field>
            <Field id="tipologia" label="Residência de interesse">
              <select id="tipologia" name="tipologia" className="field">
                {contactTopics.map((topic) => (
                  <option key={topic}>{topic}</option>
                ))}
              </select>
            </Field>
            <Field id="mensagem" label="Mensagem (opcional)" className="md:col-span-2">
              <textarea
                id="mensagem"
                name="mensagem"
                rows={3}
                placeholder="Prefere visita presencial ou por vídeo? Algum horário?"
                className="field block resize-y"
              />
            </Field>

            {/* LGPD: consentimento livre, informado e inequívoco (art. 8º) */}
            <fieldset className="space-y-4 text-caption md:col-span-2">
              <legend className="sr-only">Privacidade</legend>
              <div>
                <label className="flex items-start gap-3">
                  <input type="checkbox" name="consentimento" required className={checkbox} {...errorProps("consentimento")} />
                  <span>
                    Li a{" "}
                    <Link href="/privacidade" className="underline underline-offset-4">
                      Política de Privacidade
                    </Link>{" "}
                    e autorizo o contato para este atendimento.
                  </span>
                </label>
                {errors.consentimento && (
                  <p id="consentimento-error" className="mt-2 pl-9 text-error">
                    {errors.consentimento}
                  </p>
                )}
              </div>
              <label className="flex items-start gap-3">
                <input type="checkbox" name="marketing" className={checkbox} />
                <span>Quero receber novidades sobre lançamentos da Atelier (opcional).</span>
              </label>
            </fieldset>

            <div className="md:col-span-2">
              <button type="submit" className="btn btn-primary w-full sm:w-auto">
                Continuar no WhatsApp
              </button>
              <p className="mt-4 max-w-[58ch] text-caption text-fg-2">
                Seus dados são usados só para responder a este pedido e agendar a visita. Para pedir
                a exclusão, escreva para {site.dpo.email}.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
