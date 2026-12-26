import { SectionHeading } from "@/components/section-heading";
import { PlanLoader } from "@/components/plan-loader";

export function Plan() {
  return (
    <section id="planta" aria-labelledby="planta-title" className="on-dark unfold section bg-ink">
      <div className="shell">
        <SectionHeading
          id="planta-title"
          title={
            <>
              Entre na planta. <em>Antes da obra.</em>
            </>
          }
          lead="Gire a vista, separe os ambientes em camadas e veja a área de cada cômodo. A planta é esquemática: serve para entender a distribuição, não para medir o projeto."
        />
        <PlanLoader />
      </div>
    </section>
  );
}
