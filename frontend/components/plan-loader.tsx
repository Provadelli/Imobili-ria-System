"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

const FloorPlan3D = dynamic(
  () => import("@/components/floor-plan-3d").then((mod) => mod.FloorPlan3D),
  { ssr: false },
);

/** Só baixa a planta quando ela está perto da tela. A altura já fica reservada. */
export function PlanLoader() {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "600px" },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="after-heading min-h-[64rem] lg:min-h-[44rem]">
      {near && <FloorPlan3D />}
    </div>
  );
}
