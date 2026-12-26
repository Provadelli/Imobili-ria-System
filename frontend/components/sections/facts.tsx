import type { CSSProperties } from "react";
import { facts } from "@/lib/content";

/** Os algarismos rolam até o valor (CSS). O leitor de tela recebe o número pronto. */
export function Facts() {
  return (
    <section aria-label="O empreendimento em números" className="shell pt-14 lg:pt-20">
      <dl className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
        {facts.map((fact, i) => (
          <div
            key={fact.label}
            data-reveal
            style={{ "--i": i } as CSSProperties}
            className="flex flex-col-reverse justify-end"
          >
            <dt className="mt-1 max-w-[16ch] text-fg-2">{fact.label}</dt>
            <dd className="text-display font-semibold tabular-nums">
              <span className="sr-only">{fact.value}</span>
              <span aria-hidden="true" className="flex">
                {[...fact.value].map((digit, d) => (
                  <span key={d} className="digit" style={{ "--digit": digit, "--d": d } as CSSProperties} />
                ))}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
