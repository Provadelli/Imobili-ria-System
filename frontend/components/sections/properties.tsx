import Image from "next/image";
import { PlanLink } from "@/components/plan-link";
import { SectionHeading } from "@/components/section-heading";
import { residences } from "@/lib/content";
import type { FloorPlan } from "@/lib/floor-plans";

/** Comparação lado a lado. O subgrid mantém cada linha alinhada entre as três colunas. */
export function Properties() {
  return (
    <section id="imoveis" aria-labelledby="imoveis-title" className="section">
      <div className="shell">
        <SectionHeading
          id="imoveis-title"
          title={
            <>
              Três tipologias. <em>Um mesmo padrão.</em>
            </>
          }
          lead="Compare área, suítes e vagas e abra a planta de cada residência em 3D."
        />

        <ul className="after-heading grid gap-x-6 gap-y-16 md:grid-cols-3 md:grid-rows-[repeat(5,auto)] md:gap-y-0">
          {residences.map((unit) => (
            <li key={unit.id} className="grid content-start md:row-span-5 md:grid-rows-subgrid">
              <div className="relative aspect-[4/3] overflow-hidden rounded-media bg-sand md:aspect-[4/5]">
                <Image
                  src={unit.image}
                  alt={unit.alt}
                  fill
                  sizes="(min-width: 1280px) 25rem, (min-width: 768px) 32vw, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="mt-6">
                <h3 className="text-headline">{unit.name}</h3>
                <p className="mt-2 text-fg-2">{unit.description}</p>
              </div>

              <dl className="mt-6">
                {[
                  ["Área privativa", `${unit.area} m²`],
                  ["Suítes", unit.suites],
                  ["Vagas", unit.parking],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-baseline justify-between border-t border-line py-3">
                    <dt className="text-fg-2">{label}</dt>
                    <dd className="font-semibold tabular-nums">{value}</dd>
                  </div>
                ))}
              </dl>

              <ul className="space-y-1.5 border-t border-line pt-4">
                {unit.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                <PlanLink id={unit.id as FloorPlan["id"]} name={unit.name} />
                <a href="#contato" className="link py-2">
                  Agendar visita
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
