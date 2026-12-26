"use client";

import type { FloorPlan } from "@/lib/floor-plans";
import { selectPlan } from "@/lib/plan-store";

/** Leva à planta 3D já na tipologia escolhida. Sem JavaScript, continua um link. */
export function PlanLink({ id, name }: { id: FloorPlan["id"]; name: string }) {
  return (
    <a href="#planta" onClick={() => selectPlan(id)} className="btn btn-secondary btn-sm">
      Ver planta em 3D
      <span className="sr-only"> de {name}</span>
    </a>
  );
}
