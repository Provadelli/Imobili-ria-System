import type { CSSProperties } from "react";
import Image from "next/image";
import { SectionHeading } from "@/components/section-heading";
import { aboutImage } from "@/lib/content";

const statement =
  "Uma torre com 48 residências, projeto arquitetônico autoral e entrega prevista para o quarto trimestre de 2028.".split(
    " ",
  );

/** O texto acende palavra a palavra com a rolagem; a foto se abre até ocupar a tela. */
export function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-title" className="bg-sand">
      <div className="shell pt-[clamp(5rem,3.2rem+6.4vw,9rem)]">
        <SectionHeading
          id="sobre-title"
          title={
            <>
              Uma imobiliária focada em um endereço. <em>E em quem vai morar nele.</em>
            </>
          }
        />
        <div className="after-heading grid gap-x-16 gap-y-8 lg:grid-cols-[8fr_4fr] lg:items-end">
          <p
            className="reading text-title font-semibold"
            style={{ "--words": statement.length } as CSSProperties}
          >
            {statement.map((word, i) => (
              <span key={i} style={{ "--i": i } as CSSProperties}>
                {word}{" "}
              </span>
            ))}
          </p>
          <p data-reveal className="max-w-[34rem] text-lead text-fg-2">
            Memorial descritivo, plantas e condições de pagamento ficam à disposição por escrito
            antes de qualquer reserva.
          </p>
        </div>
      </div>
      <div className="expand after-heading relative h-[60svh] overflow-clip lg:h-[92svh]">
        <div className="parallax absolute inset-x-0 -inset-y-[10%]">
          <Image src={aboutImage.src} alt={aboutImage.alt} fill sizes="100vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
