"use client";

import { useEffect } from "react";

/**
 * Entrada das seções. Marca cada [data-reveal] que ainda está abaixo da tela com
 * data-motion="wait" e troca para "in" quando ele aparece; o CSS faz o resto.
 * Sem JavaScript ou com movimento reduzido nada é marcado, e o conteúdo fica visível.
 */
export function Motion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.motion = "in";
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    const fold = window.innerHeight;
    const elements = [...document.querySelectorAll<HTMLElement>("[data-reveal]")];
    // Lê tudo antes de escrever, para não forçar layout a cada item.
    const below = elements.filter((el) => el.getBoundingClientRect().top >= fold);
    for (const el of below) {
      el.dataset.motion = "wait";
      observer.observe(el);
    }
    return () => {
      observer.disconnect();
      for (const el of below) delete el.dataset.motion;
    };
  }, []);

  return null;
}
