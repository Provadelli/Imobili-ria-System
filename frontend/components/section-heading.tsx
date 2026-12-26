import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Cabeçalho único de seção. A segunda frase do título vai em <em> e entra um passo depois. */
export function SectionHeading({
  id,
  title,
  lead,
  className,
}: {
  id: string;
  title: ReactNode;
  lead?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <h2 id={id} data-reveal className="text-title">
        {title}
      </h2>
      {lead && (
        <p data-reveal className="mt-5 max-w-[38rem] text-lead text-balance text-fg-2 [--i:2]">
          {lead}
        </p>
      )}
    </div>
  );
}
