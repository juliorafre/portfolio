"use client";

import { useId, useLayoutEffect, useRef } from "react";
import {
  animateThermalField,
  HEIGHT,
  intensity,
  type LogoProps,
  SCALE,
  STOPS,
  WIDTH,
} from "./field";
import { DEFAULTS } from "./settings";
import { KYOKI_WORDMARK } from "./wordmark";

export function ThermalLogo(props: LogoProps) {
  const id = useId();
  const ref = useRef<SVGSVGElement>(null);
  const field = useRef<ReturnType<typeof animateThermalField>>(undefined);
  const initial = useRef(props);
  const p = props.settings;
  const channel = (n: number) => p.palette.map((rgb) => rgb[n]).join(" ");
  useLayoutEffect(() => {
    if (ref.current) {
      field.current = animateThermalField(ref.current, initial.current);
    }
    return () => field.current?.dispose();
  }, []);
  useLayoutEffect(() => {
    field.current?.update(props);
  }, [props]);

  return (
    <svg
      aria-label="Kyoki wordmark with an interactive thermal field"
      className={props.intro ? "size-full touch-none" : "size-full"}
      colorInterpolation="sRGB"
      ref={ref}
      role="img"
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
    >
      <title>Kyoki Lab</title>
      <defs>
        <mask
          height={HEIGHT}
          id={`${id}-logo`}
          maskUnits="userSpaceOnUse"
          style={{ maskType: "alpha" }}
          width={WIDTH}
          x="0"
          y="0"
        >
          <g transform={props.intro ? "scale(0)" : undefined}>
            {KYOKI_WORDMARK.map(({ d, id: letter }) => (
              <path d={d} key={letter} />
            ))}
          </g>
        </mask>
        <linearGradient
          gradientTransform={`rotate(${p.angle} 462.5 265.5)`}
          gradientUnits="userSpaceOnUse"
          id={`${id}-wave`}
          x1="0"
          x2={WIDTH}
        >
          {STOPS.map((s) => (
            <stop
              key={s}
              offset={s}
              stopColor="black"
              stopOpacity={intensity(s, 0, 0, p)}
            />
          ))}
        </linearGradient>
        <radialGradient
          cx={WIDTH / 2}
          cy={HEIGHT / 2}
          gradientUnits="userSpaceOnUse"
          id={`${id}-pointer`}
          r={(WIDTH * p.radius) / 100}
        >
          <stop offset="0" stopColor="black" stopOpacity={p.center} />
          <stop offset="0.5" stopColor="black" stopOpacity={p.middle} />
          <stop offset="1" stopColor="black" stopOpacity={p.edge} />
        </radialGradient>
        <filter
          colorInterpolationFilters="sRGB"
          height="100%"
          id={`${id}-thermal`}
          width="100%"
          x="0%"
          y="0%"
        >
          <feGaussianBlur in="SourceAlpha" stdDeviation={p.diffusion * SCALE} />
          <feColorMatrix
            type="matrix"
            values="0 0 0 1 0
						0 0 0 1 0
						0 0 0 1 0
						0 0 0 0 1"
          />
          <feComponentTransfer>
            <feFuncR tableValues={channel(0)} type="table" />
            <feFuncG tableValues={channel(1)} type="table" />
            <feFuncB tableValues={channel(2)} type="table" />
          </feComponentTransfer>
          <feGaussianBlur stdDeviation={p.softness * SCALE} />
        </filter>
      </defs>
      <g filter={`url(#${id}-thermal)`}>
        <g mask={`url(#${id}-logo)`}>
          <rect fill={`url(#${id}-wave)`} height={HEIGHT} width={WIDTH} />
          <rect
            fill={`url(#${id}-pointer)`}
            height={HEIGHT}
            opacity="0"
            width={WIDTH}
          />
        </g>
      </g>
    </svg>
  );
}

export function HeatmapPreview() {
  return (
    <div
      aria-hidden="true"
      className="size-full bg-white transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.02]"
    >
      <ThermalLogo paused={false} settings={DEFAULTS} />
    </div>
  );
}
