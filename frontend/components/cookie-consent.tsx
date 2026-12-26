"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { Modal } from "@/components/ui/modal";
import { useConsent, type ConsentChoice } from "@/hooks/use-consent";
import { cn } from "@/lib/utils";

const categories: {
  key: keyof ConsentChoice | "necessary";
  title: string;
  description: string;
}[] = [
  {
    key: "necessary",
    title: "Necessários",
    description:
      "Garantem o funcionamento do site e guardam esta escolha. Não podem ser desativados.",
  },
  {
    key: "analytics",
    title: "Análise",
    description:
      "Medem visitas de forma agregada para melhorarmos a experiência. Nenhum dado é coletado sem a sua permissão.",
  },
  {
    key: "marketing",
    title: "Marketing",
    description:
      "Permitem mostrar conteúdos dos nossos lançamentos em outras plataformas.",
  },
];

export function CookieConsent() {
  const { consent, save, preferencesOpen, openPreferences, closePreferences } = useConsent();
  const showBanner = consent === null && !preferencesOpen;

  return (
    <>
      {showBanner && (
        <section
          aria-labelledby="cookie-title"
          className="rise-in fixed inset-x-3 bottom-3 z-40 rounded-media bg-paper p-5 text-caption shadow-[0_1rem_3rem_-0.5rem_rgb(23_17_14/0.4)] sm:right-auto sm:bottom-6 sm:left-6 sm:w-[25rem] sm:p-6"
        >
          <h2 id="cookie-title" className="text-base">
            Sua privacidade importa
          </h2>
          <p className="mt-1.5 text-fg-2">
            Usamos cookies necessários para o site funcionar. Análise e marketing, só com a sua
            permissão.{" "}
            <Link href="/privacidade" className="text-fg underline underline-offset-4">
              Política de Privacidade
            </Link>
          </p>
          {/* Aceitar e rejeitar têm o mesmo peso visual (LGPD: escolha livre). */}
          <div className="mt-4 grid grid-cols-2 gap-2">
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => save({ analytics: false, marketing: false })}
            >
              Rejeitar
            </button>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => save({ analytics: true, marketing: true })}
            >
              Aceitar todos
            </button>
            <button type="button" className="btn btn-secondary btn-sm col-span-2" onClick={openPreferences}>
              Personalizar
            </button>
          </div>
        </section>
      )}

      <Modal
        open={preferencesOpen}
        onClose={closePreferences}
        labelledBy="cookie-preferences-title"
        className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg rounded-media bg-paper text-fg"
      >
        {preferencesOpen && (
          <Preferences
            initial={{
              analytics: consent?.analytics ?? false,
              marketing: consent?.marketing ?? false,
            }}
            onSave={save}
            onClose={closePreferences}
          />
        )}
      </Modal>
    </>
  );
}

function Preferences({
  initial,
  onSave,
  onClose,
}: {
  initial: ConsentChoice;
  onSave: (choice: ConsentChoice) => void;
  onClose: () => void;
}) {
  const [choice, setChoice] = useState<ConsentChoice>(initial);
  const baseId = useId();

  return (
    <div className="p-6 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <h2 id="cookie-preferences-title" className="pt-1.5 text-headline">
          Preferências de cookies
        </h2>
        <button type="button" className="icon-btn" aria-label="Fechar preferências" onClick={onClose}>
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>
      <p className="mt-2 text-caption text-fg-2">
        Escolha quais categorias você autoriza. Você pode mudar de ideia a qualquer momento pelo
        link “Preferências de cookies” no rodapé.
      </p>

      <ul className="mt-6 border-b border-line">
        {categories.map((cat) => {
          const locked = cat.key === "necessary";
          const checked = locked ? true : choice[cat.key as keyof ConsentChoice];
          const labelId = `${baseId}-${cat.key}`;
          const descId = `${labelId}-desc`;
          return (
            <li key={cat.key} className="flex items-center justify-between gap-6 border-t border-line py-4">
              <div>
                <p id={labelId} className="font-semibold">
                  {cat.title}
                </p>
                <p id={descId} className="mt-0.5 text-caption text-fg-2">
                  {cat.description}
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={checked}
                aria-labelledby={labelId}
                aria-describedby={descId}
                aria-disabled={locked || undefined}
                onClick={() => {
                  if (locked) return;
                  const key = cat.key as keyof ConsentChoice;
                  setChoice((prev) => ({ ...prev, [key]: !prev[key] }));
                }}
                className={cn(
                  "h-8 w-13 shrink-0 rounded-full p-0.5 transition-colors duration-300",
                  checked ? "bg-accent" : "bg-field",
                  locked && "cursor-not-allowed opacity-60",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "block size-7 rounded-full bg-paper shadow-sm transition-transform duration-300 ease-(--ease-spring)",
                    checked && "translate-x-5",
                  )}
                />
              </button>
            </li>
          );
        })}
      </ul>

      <div className="mt-6 grid gap-2 sm:grid-cols-2">
        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={() => onSave({ analytics: false, marketing: false })}
        >
          Rejeitar todos
        </button>
        <button type="button" className="btn btn-primary btn-sm" onClick={() => onSave(choice)}>
          Salvar escolhas
        </button>
      </div>
    </div>
  );
}
