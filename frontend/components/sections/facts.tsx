import { facts } from "@/lib/content";

export function Facts() {
  return (
    <section aria-label="O empreendimento em números" className="shell pt-14 lg:pt-20">
      <dl className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
        {facts.map((fact) => (
          <div key={fact.label} className="flex flex-col-reverse justify-end">
            <dt className="mt-1 max-w-[16ch] text-fg-2">{fact.label}</dt>
            <dd className="text-title font-semibold tabular-nums">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
