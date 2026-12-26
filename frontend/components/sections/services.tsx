import type { CSSProperties } from "react";
import { SectionHeading } from "@/components/section-heading";
import { services } from "@/lib/content";

export function Services() {
  return (
    <section id="atendimento" aria-labelledby="atendimento-title" className="section">
      <div className="shell">
        <SectionHeading
          id="atendimento-title"
          title={
            <>
              Do primeiro contato <em>à entrega das chaves.</em>
            </>
          }
          lead="Três frentes de atendimento, com um consultor responsável por todo o processo."
        />
        <ul className="after-heading grid gap-x-8 gap-y-10 md:grid-cols-3 lg:gap-x-10">
          {services.map((service, i) => (
            <li
              key={service.title}
              data-reveal
              style={{ "--i": i } as CSSProperties}
              className="rule relative pt-6"
            >
              <h3 className="text-headline">{service.title}</h3>
              <p className="mt-3 max-w-[44ch] text-fg-2">{service.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
