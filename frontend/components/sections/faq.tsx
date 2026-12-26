import type { CSSProperties } from "react";
import { Plus } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { faqs } from "@/lib/content";

/** <details> nativo: funciona sem JavaScript e a busca da página encontra as respostas. */
export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section">
      <div className="shell grid gap-x-16 gap-y-10 lg:grid-cols-[4fr_8fr]">
        <SectionHeading id="faq-title" title="Perguntas frequentes" />
        <div className="faq border-b border-line">
          {faqs.map((faq, i) => (
            <details
              key={faq.question}
              name="faq"
              data-reveal
              style={{ "--i": i } as CSSProperties}
              className="border-t border-line"
            >
              <summary className="flex items-center justify-between gap-6 py-6">
                <h3 className="text-headline">{faq.question}</h3>
                <Plus className="size-5 shrink-0 text-fg-2" aria-hidden="true" />
              </summary>
              <p className="max-w-[62ch] pr-10 pb-7 text-fg-2">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
