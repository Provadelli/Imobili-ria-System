import type { CSSProperties } from "react";
import { SectionHeading } from "@/components/section-heading";
import { locationPoints, site } from "@/lib/content";
import { cn } from "@/lib/utils";

const RINGS = [5, 10, 15];
/** Raio, em % do quadro, que equivale a 15 minutos. */
const MAX_RADIUS = 40;

const radius = (minutes: number) => (minutes / 15) * MAX_RADIUS;

function place(minutes: number, angle: number) {
  const rad = (angle * Math.PI) / 180;
  return {
    x: (50 + radius(minutes) * Math.sin(rad)).toFixed(2),
    y: (50 - radius(minutes) * Math.cos(rad)).toFixed(2),
  };
}

function position(minutes: number, angle: number): CSSProperties {
  const { x, y } = place(minutes, angle);
  return { left: `${x}%`, top: `${y}%`, "--min": minutes } as CSSProperties;
}

const labelSide = {
  left: "right-full top-1/2 mr-3 -translate-y-1/2",
  top: "bottom-full left-1/2 mb-2 -translate-x-1/2",
  bottom: "top-full left-1/2 mt-2 -translate-x-1/2",
};

/**
 * Mapa de tempo em SVG e HTML: a distância até o centro é o tempo de carro.
 * Sem iframe de terceiros, nenhum dado do visitante sai do site (LGPD).
 * A lista ao lado traz a mesma informação em texto.
 */
export function Location() {
  return (
    <section id="localizacao" aria-labelledby="localizacao-title" className="section bg-sand">
      <div className="shell grid items-center gap-x-16 gap-y-12 lg:grid-cols-[5fr_7fr]">
        <div>
          <SectionHeading
            id="localizacao-title"
            title={
              <>
                Tudo perto. <em>Nada por perto.</em>
              </>
            }
            lead={site.address}
          />
          <dl data-reveal className="mt-10 border-b border-line">
            {[...locationPoints]
              .sort((a, b) => a.minutes - b.minutes)
              .map((point) => (
                <div key={point.id} className="flex items-baseline justify-between gap-6 border-t border-line py-4">
                  <dt>{point.label}</dt>
                  <dd className="shrink-0 font-semibold tabular-nums">{point.minutes} min</dd>
                </div>
              ))}
          </dl>
        </div>

        <figure>
          <div
            aria-hidden="true"
            data-reveal="map"
            className="relative mx-auto aspect-square w-full max-w-[40rem] text-[0.75rem] leading-4 font-semibold sm:text-caption"
          >
            <svg viewBox="0 0 100 100" className="absolute inset-0 size-full">
              {[...RINGS].reverse().map((minutes) => (
                <circle
                  key={minutes}
                  className="ring-draw"
                  style={{ "--min": minutes } as CSSProperties}
                  cx="50"
                  cy="50"
                  r={radius(minutes)}
                  fill="var(--paper)"
                  fillOpacity="0.55"
                  stroke="var(--field)"
                  strokeOpacity="0.5"
                  strokeWidth="0.15"
                />
              ))}
              {locationPoints.map((point) => {
                const { x, y } = place(point.minutes, point.angle);
                return (
                  <line
                    key={point.id}
                    className="route"
                    style={{ "--min": point.minutes } as CSSProperties}
                    x1="50"
                    y1="50"
                    x2={x}
                    y2={y}
                    pathLength="1"
                    stroke="var(--accent)"
                    strokeWidth="0.3"
                  />
                );
              })}
            </svg>

            {RINGS.map((minutes) => (
              <span
                key={minutes}
                style={position(minutes, 115)}
                className="map-point absolute -translate-1/2 rounded-full bg-sand px-1.5 font-medium text-fg-2"
              >
                {minutes} min
              </span>
            ))}

            {locationPoints.map((point) => (
              <span key={point.id} style={position(point.minutes, point.angle)} className="map-point absolute -translate-1/2">
                <span className="block size-2.5 rounded-full bg-accent sm:size-3" />
                <span className={cn("absolute whitespace-nowrap", labelSide[point.side])}>{point.label}</span>
              </span>
            ))}

            <span className="absolute top-1/2 left-1/2 -translate-1/2">
              <span className="map-pulse absolute inset-0 m-auto size-4 rounded-full bg-accent sm:size-5" />
              <span className="relative block size-4 rounded-full bg-ink sm:size-5" />
              <span className="absolute top-1/2 left-full ml-2.5 -translate-y-1/2 whitespace-nowrap">
                Reserva Imperiale
              </span>
            </span>
          </div>
          <figcaption className="mt-6 text-center text-caption text-fg-2">
            Quanto mais longe do centro, mais tempo de carro. Tempos estimados e direções aproximadas.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
