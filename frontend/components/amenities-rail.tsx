"use client";

import { useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import type { amenities } from "@/lib/content";

/**
 * Trilho com rolagem nativa: toque, trackpad, roda e setas do teclado
 * funcionam sem código. Os botões são um atalho para quem usa mouse.
 */
export function AmenitiesRail({ items }: { items: typeof amenities }) {
  const rail = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState<"start" | "middle" | "end">("start");

  function onScroll() {
    const el = rail.current;
    if (!el) return;
    if (el.scrollLeft < 8) setEdge("start");
    else if (el.scrollLeft + el.clientWidth > el.scrollWidth - 8) setEdge("end");
    else setEdge("middle");
  }

  function step(direction: 1 | -1) {
    const el = rail.current;
    const card = el?.firstElementChild;
    if (!el || !card) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({
      left: direction * (card.getBoundingClientRect().width + 24),
      behavior: reduce ? "auto" : "smooth",
    });
  }

  return (
    <>
      <div className="shell flex items-end justify-between gap-8">
        <SectionHeading
          id="experiencias-title"
          title={
            <>
              Um clube privado. <em>Dentro de casa.</em>
            </>
          }
        />
        <div className="hidden gap-2 pb-1.5 md:flex">
          <button
            type="button"
            className="icon-btn"
            aria-label="Comodidade anterior"
            disabled={edge === "start"}
            onClick={() => step(-1)}
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            className="icon-btn"
            aria-label="Próxima comodidade"
            disabled={edge === "end"}
            onClick={() => step(1)}
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <ul
        ref={rail}
        onScroll={onScroll}
        tabIndex={0}
        aria-labelledby="experiencias-title"
        className="after-heading no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain scroll-px-(--rail) px-(--rail) [--rail:max(var(--gutter),calc((100%-var(--shell))/2))] focus-visible:-outline-offset-2 md:gap-6"
      >
        {items.map((item, i) => (
          <li
            key={item.title}
            data-reveal="side"
            style={{ "--i": i } as CSSProperties}
            className="group w-[min(78vw,26rem)] shrink-0 snap-start"
          >
            <div className="rail-frame relative aspect-[4/5] overflow-clip rounded-media bg-sand">
              <div className="rail-media absolute inset-y-0 -inset-x-[8%]">
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(min-width: 540px) 30rem, 90vw"
                className="zoom object-cover"
              />
              </div>
            </div>
            <h3 className="mt-5 text-headline">{item.title}</h3>
            <p className="mt-1.5 max-w-[34ch] text-fg-2">{item.description}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
