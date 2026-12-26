"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useMediaQuery } from "@/hooks/use-media-query";
import { heroImage, residences } from "@/lib/content";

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

const title = "Residências de alto padrão nos Jardins, em São Paulo.".split(" ");

/**
 * Imagem de tela cheia que percorre os ambientes. A barra de progresso é o próprio
 * relógio: ao terminar, avança. Há botão de pausa (WCAG 2.2.2), a escolha manual
 * interrompe o ciclo e, com movimento reduzido, nada gira.
 */
export function Hero() {
  const reduce = useMediaQuery("(prefers-reduced-motion: reduce)");
  const section = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(true);
  const [paused, setPaused] = useState(false);
  const [active, setActive] = useState(0);
  /** Imagens já pedidas e já carregadas: a troca só acontece com a foto pronta. */
  const [requested, setRequested] = useState<number[]>([0]);
  const [loaded, setLoaded] = useState<number[]>([0]);
  const [frame, setFrame] = useState<{ shown: number; previous: number | null }>({ shown: 0, previous: null });
  const view = views[active];
  const playing = !reduce && !paused;

  useEffect(() => {
    if (!section.current) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.3 });
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  const show = (index: number) =>
    setFrame((f) => (f.shown === index ? f : { shown: index, previous: f.shown }));

  function go(index: number) {
    setActive(index);
    setRequested((list) => (list.includes(index) ? list : [...list, index]));
    if (loaded.includes(index)) show(index);
  }

  function onLoad(index: number) {
    setLoaded((list) => (list.includes(index) ? list : [...list, index]));
    if (index === active) show(index);
  }

  return (
    <section
      ref={section}
      id="hero"
      aria-labelledby="hero-title"
      className="on-dark hero-frame relative isolate bg-ink"
    >
      <div className="absolute inset-0 overflow-clip">
        <div className="hero-media absolute inset-0">
          {views.map(
            (v, i) =>
              requested.includes(i) && (
                <div
                  key={v.id}
                  data-state={i === frame.shown ? "shown" : i === frame.previous ? "previous" : "idle"}
                  data-first={frame.previous === null || undefined}
                  className="hero-slide absolute inset-0"
                >
                  <Image
                    src={v.image}
                    alt={i === frame.shown ? v.alt : ""}
                    aria-hidden={i !== frame.shown}
                    fill
                    sizes="100vw"
                    loading="eager"
                    fetchPriority={i === 0 ? "high" : "auto"}
                    onLoad={() => onLoad(i)}
                    className="object-cover"
                  />
                </div>
              ),
          )}
        </div>
        <div className="hero-scrim absolute inset-0 z-3" />
      </div>

      <div className="hero-copy shell relative z-10 flex min-h-svh flex-col justify-end pt-32 pb-8 lg:pb-12">
        <h1 id="hero-title" className="max-w-[15ch] text-display">
          {title.map((word, i) => (
            <span key={i}>
              <span className="word">
                <span style={{ "--i": i } as CSSProperties}>{word}</span>
              </span>{" "}
            </span>
          ))}
        </h1>
        <p className="hero-rise mt-6 max-w-[34rem] text-lead">
          Três tipologias de 520 a 680&nbsp;m², com projeto arquitetônico autoral. Veja as plantas,
          explore cada ambiente em 3D e converse com um consultor.
        </p>
        <div className="hero-rise mt-8 flex flex-wrap gap-3 [--i:1]">
          <a href="#imoveis" className="btn btn-primary">
            Ver imóveis
          </a>
          <a href="#planta" className="btn btn-secondary">
            Explorar planta 3D
          </a>
        </div>

        <div className="mt-12 flex flex-col gap-5 border-t border-line pt-6 md:flex-row md:items-center lg:mt-16">
          <div className="flex items-center justify-between gap-4 md:flex-1">
            <p aria-live={playing ? "off" : "polite"} className="text-caption">
              <span key={view.id} className="rise-in block">
                <span className="block text-base font-semibold">{view.title}</span>
                <span className="text-fg-2">{view.meta}</span>
              </span>
            </p>
            {!reduce && (
              <button
                type="button"
                className="icon-btn"
                aria-label={paused ? "Retomar a troca de imagens" : "Pausar a troca de imagens"}
                onClick={() => setPaused(!paused)}
              >
                {paused ? (
                  <Play className="size-4" aria-hidden="true" />
                ) : (
                  <Pause className="size-4" aria-hidden="true" />
                )}
              </button>
            )}
          </div>
          <div
            role="group"
            aria-label="Escolher imagem"
            className="segmented no-scrollbar -mx-1 max-w-[calc(100%+0.5rem)] self-start overflow-x-auto md:self-auto"
          >
            {views.map((v, i) => (
              <button
                key={v.id}
                type="button"
                aria-pressed={i === active}
                onClick={() => {
                  setPaused(true);
                  go(i);
                }}
                className="relative overflow-clip"
              >
                {v.label}
                {playing && i === active && (
                  <span
                    aria-hidden="true"
                    data-hold={!inView || undefined}
                    className="hero-progress"
                    onAnimationEnd={() => go((i + 1) % views.length)}
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
