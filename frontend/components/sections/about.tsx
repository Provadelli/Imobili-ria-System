import Image from "next/image";
import { SectionHeading } from "@/components/section-heading";
import { aboutImage } from "@/lib/content";

export function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-title" className="section bg-sand">
      <div className="shell grid items-center gap-x-16 gap-y-12 lg:grid-cols-2">
        <div>
          <SectionHeading
            id="sobre-title"
            title={
              <>
                Uma imobiliária focada em um endereço. <em>E em quem vai morar nele.</em>
              </>
            }
          />
          <div className="mt-8 max-w-[34rem] space-y-5 text-lead text-fg-2">
            <p>
              A Atelier Residences vende o Reserva Imperiale: uma torre com 48 residências, projeto
              arquitetônico autoral e entrega prevista para o quarto trimestre de 2028.
            </p>
            <p>
              Memorial descritivo, plantas e condições de pagamento ficam à disposição por escrito
              antes de qualquer reserva.
            </p>
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-media lg:aspect-square">
          <Image
            src={aboutImage.src}
            alt={aboutImage.alt}
            fill
            sizes="(min-width: 1024px) 36rem, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
