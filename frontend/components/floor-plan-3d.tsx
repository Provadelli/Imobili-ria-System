"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { Layers, Pause, Play } from "lucide-react";
import { useMediaQuery } from "@/hooks/use-media-query";
import {
  floorPlans,
  roomArea,
  type Room,
  type RoomType,
} from "@/lib/floor-plans";
import { getPlan, selectPlan, subscribePlan } from "@/lib/plan-store";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/*  Planta isométrica em SVG — projeção calculada no cliente, sem bibliotecas  */
/* -------------------------------------------------------------------------- */

const W = 920;
const H = 560;
const WALL_H = 1.3;
const SLAB = 0.28;

const palette: Record<RoomType, { top: string; label: string }> = {
  living: { top: "#6e5c49", label: "Estar" },
  kitchen: { top: "#82694c", label: "Cozinha" },
  dining: { top: "#776048", label: "Jantar" },
  bedroom: { top: "#574739", label: "Dormitório" },
  terrace: { top: "#5d6a66", label: "Terraço" },
  garden: { top: "#56664a", label: "Jardim" },
  hall: { top: "#665a50", label: "Hall" },
};

/** Cada tipo sobe um degrau diferente quando a planta é "explodida". */
const tier: Record<RoomType, number> = {
  garden: 0,
  terrace: 0,
  living: 1,
  hall: 1,
  kitchen: 2,
  dining: 2,
  bedroom: 3,
};

type Prop = { fx: number; fy: number; fw: number; fd: number; h: number; color: string; kind?: "water" | "tree" };

const propsFor = (room: Room): Prop[] => {
  switch (room.type) {
    case "bedroom":
      return [
        { fx: 0.25, fy: 0.2, fw: 0.5, fd: 0.55, h: 0.35, color: "#e9dcc3" },
        { fx: 0.3, fy: 0.2, fw: 0.4, fd: 0.14, h: 0.55, color: "#c9ad84" },
      ];
    case "living":
      return [
        { fx: 0.15, fy: 0.55, fw: 0.45, fd: 0.2, h: 0.4, color: "#d8cdb8" },
        { fx: 0.25, fy: 0.3, fw: 0.25, fd: 0.15, h: 0.18, color: "#c9ad84" },
        { fx: 0.7, fy: 0.15, fw: 0.2, fd: 0.2, h: 0.3, color: "#8a7a5c" },
      ];
    case "kitchen":
      return [{ fx: 0.2, fy: 0.35, fw: 0.6, fd: 0.25, h: 0.45, color: "#e9dcc3" }];
    case "dining":
      return [{ fx: 0.2, fy: 0.25, fw: 0.6, fd: 0.5, h: 0.32, color: "#c9ad84" }];
    case "terrace":
      return [{ fx: 0.12, fy: 0.2, fw: 0.76, fd: 0.6, h: 0.04, color: "#7fb3bd", kind: "water" }];
    case "garden":
      return [
        { fx: 0.2, fy: 0.3, fw: 0.14, fd: 0.14, h: 0.9, color: "#8fa876", kind: "tree" },
        { fx: 0.62, fy: 0.55, fw: 0.14, fd: 0.14, h: 0.7, color: "#8fa876", kind: "tree" },
      ];
    case "hall":
      return [{ fx: 0.3, fy: 0.3, fw: 0.4, fd: 0.4, h: 0.1, color: "#c9ad84" }];
  }
};

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

function shade(hex: string, f: number) {
  const n = parseInt(hex.slice(1), 16);
  const c = (v: number) => clamp(Math.round(v * f), 0, 255);
  return `rgb(${c((n >> 16) & 255)} ${c((n >> 8) & 255)} ${c(n & 255)})`;
}

type Edge = { name: "N" | "S" | "W" | "E"; nx: number; ny: number };
const edges: Edge[] = [
  { name: "N", nx: 0, ny: -1 },
  { name: "S", nx: 0, ny: 1 },
  { name: "W", nx: -1, ny: 0 },
  { name: "E", nx: 1, ny: 0 },
];

/** Interpola de 0 a 1 com desaceleração suave. Devolve o cancelamento. */
function tween(ms: number, onUpdate: (t: number) => void) {
  const start = performance.now();
  let raf = 0;
  const tick = (now: number) => {
    const p = clamp((now - start) / ms, 0, 1);
    onUpdate(1 - Math.pow(1 - p, 4));
    if (p < 1) raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(raf);
}

const REST_ANGLE = -0.62;

export function FloorPlan3D() {
  const reduce = useMediaQuery("(prefers-reduced-motion: reduce)");
  const compact = useMediaQuery("(max-width: 640px)");
  const stageRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  const planId = useSyncExternalStore(subscribePlan, getPlan, getPlan);
  const [selection, setSelection] = useState<{ plan: string; room: string } | null>(null);
  // Começa desmontada para a entrada; com movimento reduzido, já começa pronta.
  const [angle, setAngle] = useState(reduce ? REST_ANGLE : REST_ANGLE - 0.7);
  const [explode, setExplode] = useState(reduce ? 0 : 1);
  const [auto, setAuto] = useState(false);
  const drag = useRef<{ x: number; angle: number } | null>(null);
  const stopTween = useRef<() => void>(() => {});
  const assembled = useRef(false);

  const plan = useMemo(() => floorPlans.find((p) => p.id === planId) ?? floorPlans[0], [planId]);
  const selected = selection?.plan === planId ? selection.room : null;
  const setSelected = (id: string) => setSelection({ plan: planId, room: id });
  const room = plan.rooms.find((r) => r.id === selected) ?? null;

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.35,
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  // Momento de entrada: os ambientes descem e a planta se monta, uma única vez.
  useEffect(() => {
    if (!inView || assembled.current) return;
    assembled.current = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    stopTween.current = tween(1800, (t) => {
      setExplode(1 - t);
      setAngle(REST_ANGLE - 0.7 * (1 - t));
      if (t === 1) setAuto(true);
    });
  }, [inView]);

  useEffect(() => () => stopTween.current(), []);

  // Giro contínuo enquanto a planta está visível. Arrastar ou o botão de pausa interrompem.
  useEffect(() => {
    if (!auto || !inView || reduce) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const delta = now - last;
      if (delta > 32) {
        setAngle((a) => a + delta * 0.00018);
        last = now;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [auto, inView, reduce]);

  const [layered, setLayered] = useState(false);
  function toggleLayers() {
    const from = explode;
    const target = layered ? 0 : 1;
    setLayered(!layered);
    stopTween.current();
    if (reduce) return setExplode(target);
    stopTween.current = tween(700, (t) => setExplode(from + (target - from) * t));
  }

  /* ----------------------------- projeção --------------------------------- */
  const scale = 1240 / (plan.cols + plan.rows);
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const cx0 = plan.cols / 2;
  const cy0 = plan.rows / 2;

  const project = (x: number, y: number, z: number): [number, number] => {
    const px = x - cx0;
    const py = y - cy0;
    const rx = px * cos - py * sin;
    const ry = px * sin + py * cos;
    return [W / 2 + rx * scale, H * (0.6 + explode * 0.12) + ry * scale * 0.6 - z * scale * 0.8];
  };

  const pts = (list: [number, number][]) => list.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");

  const depth = (x: number, y: number) => {
    const px = x - cx0;
    const py = y - cy0;
    return px * sin + py * cos;
  };

  /** Desenha um prisma (topo + faces voltadas ao observador). */
  const box = (
    key: string,
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    z0: number,
    z1: number,
    color: string,
    extra?: { opacity?: number; stroke?: string; strokeWidth?: number },
  ) => {
    const nodes: ReactNode[] = [];
    edges.forEach((e) => {
      const facing = e.nx * sin + e.ny * cos > 0.001;
      if (!facing) return;
      const a: [number, number] = e.name === "N" ? [x0, y0] : e.name === "S" ? [x0, y1] : e.name === "W" ? [x0, y0] : [x1, y0];
      const b: [number, number] = e.name === "N" ? [x1, y0] : e.name === "S" ? [x1, y1] : e.name === "W" ? [x0, y1] : [x1, y1];
      const light = e.nx * sin + e.ny * cos;
      nodes.push(
        <polygon
          key={`${key}-${e.name}`}
          points={pts([project(a[0], a[1], z0), project(b[0], b[1], z0), project(b[0], b[1], z1), project(a[0], a[1], z1)])}
          fill={shade(color, 0.55 + light * 0.3)}
          fillOpacity={extra?.opacity ?? 1}
        />,
      );
    });
    nodes.push(
      <polygon
        key={`${key}-top`}
        points={pts([project(x0, y0, z1), project(x1, y0, z1), project(x1, y1, z1), project(x0, y1, z1)])}
        fill={color}
        fillOpacity={extra?.opacity ?? 1}
        stroke={extra?.stroke}
        strokeWidth={extra?.strokeWidth}
        strokeLinejoin="round"
      />,
    );
    return nodes;
  };

  /* --------------------------- fundo e sombras ----------------------------- */
  const grid: ReactNode[] = [];
  const pad = 3;
  for (let i = -pad; i <= plan.cols + pad; i++) {
    grid.push(
      <line
        key={`gx${i}`}
        x1={project(i, -pad, -0.4)[0]}
        y1={project(i, -pad, -0.4)[1]}
        x2={project(i, plan.rows + pad, -0.4)[0]}
        y2={project(i, plan.rows + pad, -0.4)[1]}
      />,
    );
  }
  for (let j = -pad; j <= plan.rows + pad; j++) {
    grid.push(
      <line
        key={`gy${j}`}
        x1={project(-pad, j, -0.4)[0]}
        y1={project(-pad, j, -0.4)[1]}
        x2={project(plan.cols + pad, j, -0.4)[0]}
        y2={project(plan.cols + pad, j, -0.4)[1]}
      />,
    );
  }

  const ordered = [...plan.rooms].sort(
    (a, b) => depth(a.x + a.w / 2, a.y + a.d / 2) - depth(b.x + b.w / 2, b.y + b.d / 2),
  );

  /** No celular o SVG encolhe; os números crescem para continuar legíveis. */
  const k = compact ? 2 : 1;

  const renderRoom = (r: Room) => {
    const isSel = r.id === selected;
    const lift = tier[r.type] * explode * 1.5 + (isSel ? 0.55 : 0);
    const zb = lift;
    const zt = lift + SLAB;
    const base = palette[r.type].top;
    const x1 = r.x + r.w;
    const y1 = r.y + r.d;
    const nodes: ReactNode[] = [];

    // laje + piso
    nodes.push(
      ...box(`${r.id}-slab`, r.x, r.y, x1, y1, zb, zt, isSel ? shade(base, 1.35) : base, {
        stroke: isSel ? "#fff1cf" : "rgba(233,207,160,0.55)",
        strokeWidth: isSel ? 2 : 1,
      }),
    );

    // paredes dos fundos (face interna, translúcida)
    edges.forEach((e) => {
      const facing = e.nx * sin + e.ny * cos > 0.001;
      if (facing) return;
      const a: [number, number] = e.name === "N" ? [r.x, r.y] : e.name === "S" ? [r.x, y1] : e.name === "W" ? [r.x, r.y] : [x1, r.y];
      const b: [number, number] = e.name === "N" ? [x1, r.y] : e.name === "S" ? [x1, y1] : e.name === "W" ? [r.x, y1] : [x1, y1];
      const wallTop = zt + WALL_H;
      nodes.push(
        <polygon
          key={`${r.id}-w-${e.name}`}
          points={pts([project(a[0], a[1], zt), project(b[0], b[1], zt), project(b[0], b[1], wallTop), project(a[0], a[1], wallTop)])}
          fill={isSel ? "rgba(255,241,207,0.22)" : "rgba(251,248,243,0.09)"}
          stroke={isSel ? "#fff1cf" : "rgba(233,207,160,0.45)"}
          strokeWidth={isSel ? 1.6 : 1}
          strokeLinejoin="round"
        />,
      );
    });

    // mobiliário
    propsFor(r)
      .map((p, i) => ({ p, i }))
      .sort((a, b) => depth(r.x + (a.p.fx + a.p.fw / 2) * r.w, r.y + (a.p.fy + a.p.fd / 2) * r.d) - depth(r.x + (b.p.fx + b.p.fw / 2) * r.w, r.y + (b.p.fy + b.p.fd / 2) * r.d))
      .forEach(({ p, i }) => {
        const px0 = r.x + p.fx * r.w;
        const py0 = r.y + p.fy * r.d;
        const px1 = px0 + p.fw * r.w;
        const py1 = py0 + p.fd * r.d;
        if (p.kind === "tree") {
          const [tx, ty] = project((px0 + px1) / 2, (py0 + py1) / 2, zt);
          const [, topY] = project((px0 + px1) / 2, (py0 + py1) / 2, zt + p.h + 0.9);
          nodes.push(
            <g key={`${r.id}-p${i}`}>
              <line x1={tx} y1={ty} x2={tx} y2={topY + 8} stroke="#8a6a44" strokeWidth={3} />
              <circle cx={tx} cy={topY} r={scale * 0.5} fill="#8fa876" fillOpacity={0.9} />
              <circle cx={tx - scale * 0.15} cy={topY - scale * 0.1} r={scale * 0.28} fill="#adc295" fillOpacity={0.7} />
            </g>,
          );
          return;
        }
        nodes.push(
          ...box(`${r.id}-p${i}`, px0, py0, px1, py1, zt, zt + p.h, p.color, {
            opacity: p.kind === "water" ? 0.85 : 1,
            stroke: p.kind === "water" ? "#cfe6ea" : undefined,
            strokeWidth: p.kind === "water" ? 1.5 : undefined,
          }),
        );
      });

    const [lx, ly] = project(r.x + r.w / 2, r.y + r.d / 2, zt + WALL_H + 0.7);
    const idx = plan.rooms.indexOf(r) + 1;

    return (
      <g
        key={r.id}
        onPointerEnter={() => setSelected(r.id)}
        onClick={() => setSelected(r.id)}
      >
        {nodes}
        <g aria-hidden="true">
          <circle cx={lx} cy={ly} r={14 * k} fill={isSel ? "#fff1cf" : "#17110e"} />
          <text x={lx} y={ly + 5 * k} textAnchor="middle" fontSize={14 * k} fontWeight={700} fill={isSel ? "#17110e" : "#fbf8f3"}>
            {idx}
          </text>
        </g>
      </g>
    );
  };

  const onPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    drag.current = { x: e.clientX, angle };
    setAuto(false);
    stopTween.current();
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!drag.current) return;
    setAngle(drag.current.angle + (e.clientX - drag.current.x) * 0.008);
  };
  const onPointerUp = () => {
    drag.current = null;
  };

  const degrees = ((((angle * 180) / Math.PI) % 360) + 360) % 360;

  return (
    <div className="grid gap-10 lg:min-h-[44rem] lg:grid-cols-[8fr_4fr] lg:gap-12">
      <div
        ref={stageRef}
        className="flex flex-col overflow-hidden rounded-media bg-[radial-gradient(circle_at_50%_45%,#3a2d25,#221a16_70%)]"
      >
        <svg
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label={`Planta em 3D: ${plan.label}, com ${plan.rooms.length} ambientes. A lista de ambientes traz nome e área de cada um.`}
          className="my-auto block h-auto w-full cursor-grab overflow-visible touch-pan-y select-none active:cursor-grabbing"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          <defs>
            <filter id="plan-blur" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="6" />
            </filter>
          </defs>
          <g stroke="rgba(214,187,146,0.1)" strokeWidth={1}>
            {grid}
          </g>
          <g filter="url(#plan-blur)" fillOpacity={0.4 - explode * 0.15} fill="#000">
            {plan.rooms.map((r) => (
              <polygon
                key={`sh-${r.id}`}
                points={pts([
                  project(r.x, r.y, -0.38),
                  project(r.x + r.w, r.y, -0.38),
                  project(r.x + r.w, r.y + r.d, -0.38),
                  project(r.x, r.y + r.d, -0.38),
                ])}
              />
            ))}
          </g>
          {ordered.map(renderRoom)}
        </svg>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-line p-4 sm:px-6">
          <label className="flex min-h-11 min-w-48 flex-1 items-center gap-4 text-caption font-semibold">
            Girar
            <input
              type="range"
              min={0}
              max={360}
              value={Math.round(degrees)}
              aria-valuetext={`${Math.round(degrees)} graus`}
              onChange={(e) => {
                setAuto(false);
                stopTween.current();
                setAngle((Number(e.target.value) * Math.PI) / 180);
              }}
              className="h-6 w-full cursor-pointer accent-accent"
            />
          </label>
          <div className="flex gap-2">
            {!reduce && (
              <button
                type="button"
                className="icon-btn"
                aria-label={auto ? "Parar o giro automático" : "Girar automaticamente"}
                onClick={() => {
                  stopTween.current();
                  setAuto((v) => !v);
                }}
              >
                {auto ? <Pause className="size-5" aria-hidden="true" /> : <Play className="size-5" aria-hidden="true" />}
              </button>
            )}
            <button type="button" className="btn btn-secondary btn-sm" onClick={toggleLayers}>
              <Layers className="size-4" aria-hidden="true" />
              {layered ? "Juntar camadas" : "Separar camadas"}
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col">
        <div role="group" aria-label="Tipologia" className="segmented">
          {floorPlans.map((p) => (
            <button key={p.id} type="button" aria-pressed={p.id === planId} onClick={() => selectPlan(p.id)}>
              {p.label.split(" ")[0]}
            </button>
          ))}
        </div>

        <div aria-live="polite" className="mt-7 min-h-[8.5rem]">
          <h3 className="text-headline">{room ? room.name : plan.label}</h3>
          <p className="mt-1 text-lead font-semibold tabular-nums">
            {room ? `≈ ${roomArea(plan, room)} m²` : `${plan.area} m² privativos`}
          </p>
          <p className="mt-2 text-caption text-fg-2">
            {room ? room.note : `${plan.rooms.length} ambientes. Escolha um na lista ou direto na planta.`}
          </p>
        </div>

        <ol className="mt-4 border-b border-line">
          {plan.rooms.map((r, i) => (
            <li key={r.id} className="border-t border-line">
              <button
                type="button"
                onClick={() => setSelected(r.id)}
                aria-pressed={r.id === selected}
                className={cn(
                  "flex min-h-11 w-full items-center gap-3 text-left text-[0.9375rem] transition-colors",
                  r.id === selected ? "font-semibold text-fg" : "text-fg-2 hover:text-fg",
                )}
              >
                <span className="w-5 shrink-0 tabular-nums">{i + 1}</span>
                <span className="flex-1">{r.name}</span>
                <span className="tabular-nums">{roomArea(plan, r)} m²</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
