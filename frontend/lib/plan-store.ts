import type { FloorPlan } from "@/lib/floor-plans";

/**
 * Tipologia aberta na planta 3D. Fica fora do componente porque o catálogo
 * pode escolher a planta antes de ela ser carregada.
 */
let current: FloorPlan["id"] = "cobertura";
const listeners = new Set<() => void>();

export function selectPlan(id: FloorPlan["id"]) {
  current = id;
  listeners.forEach((listener) => listener());
}

export function subscribePlan(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export const getPlan = () => current;
