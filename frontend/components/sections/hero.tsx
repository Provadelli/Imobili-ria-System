"use client";

import { useState } from "react";
import Image from "next/image";
import { heroImage, residences } from "@/lib/content";
import { cn } from "@/lib/utils";

const views = [
  {
    id: "fachada",
    label: "Fachada",
    title: "Reserva Imperiale",
    meta: "Torre única com 48 residências",
    image: heroImage.src,
    alt: heroImage.alt,
  },
  ...residences.map((r) => ({
    id: r.id,
    label: r.tag,
    title: r.name,
    meta: `${r.area} m², ${r.suites} suítes e ${r.parking} vagas`,
    image: r.image,
    alt: r.alt,
  })),
];

/** Imagem de tela cheia. O visitante escolhe o que ver; nada gira sozinho. */
export function Hero() {
  const [active, setActive] = useState(0);
  /** Imagens já pedidas e já carregadas: a troca só acontece com a foto pronta. */
  const [requested, setRequested] = useState<number[]>([0]);
  const [loaded, setLoaded] = useState<number[]>([0]);
  const [shown, setShown] = useState(0);
  const view = views[active];

  function choose(index: number) {
    setActive(index);
    setRequested((list) => (list.includes(index) ? list : [...list, index]));
    if (loaded.includes(index)) setShown(index);
  }

  function onLoad(index: number) {
    setLoaded((list) => (list.includes(index) ? list : [...list, index]));
    if (index === active) setShown(index);
  }

  return (
    <section id="hero" aria-labelledby="hero-title" className="on-dark hero-frame relative bg-ink">
      <div className="absolute inset-0 overflow-hidden">
        <div className="hero-media absolute inset-0">
          {views.map(
            (v, i) =>
              requested.includes(i) && (
                <Image
                  key={v.id}
                  src={v.image}
                  alt={i === shown ? v.alt : ""}
                  aria-hidden={i !== shown}
                  fill
                  sizes="100vw"
                  loading="eager"
                  fetchPriority={i === 0 ? "high" : "auto"}
                  onLoad={() => onLoad(i)}
                  className={cn(
                    "object-cover transition-opacity duration-700",
                    i === shown ? "opacity-100" : "opacity-0",
                  )}
                />
              ),
          )}
        </div>
        <div className="hero-scrim absolute inset-0" />
      </div>

      <div className="shell relative flex min-h-svh flex-col justify-end pt-32 pb-8 lg:pb-12">
        <h1 id="hero-title" className="max-w-[15ch] text-display">
          Residências de alto padrão nos Jardins, em São Paulo.
        </h1>
        <p className="mt-6 max-w-[34rem] text-lead">
          Três tipologias de 520 a 680&nbsp;m², com projeto arquitetônico autoral. Veja as plantas,
          explore cada ambiente em 3D e converse com um consultor.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#imoveis" className="btn btn-primary">
            Ver imóveis
          </a>
          <a href="#planta" className="btn btn-secondary">
            Explorar planta 3D
          </a>
        </div>

        <div className="mt-12 flex flex-col gap-5 border-t border-line pt-6 md:flex-row md:items-center md:justify-between lg:mt-16">
          <p aria-live="polite" className="text-caption">
            <span className="block text-base font-semibold">{view.title}</span>
            <span className="text-fg-2">{view.meta}</span>
          </p>
          <div
            role="group"
            aria-label="Escolher imagem"
            className="segmented no-scrollbar -mx-1 max-w-[calc(100%+0.5rem)] self-start overflow-x-auto md:self-auto"
          >
            {views.map((v, i) => (
              <button key={v.id} type="button" aria-pressed={i === active} onClick={() => choose(i)}>
                {v.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
