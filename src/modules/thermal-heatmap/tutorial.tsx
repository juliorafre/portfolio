"use client";

import { ArrowUpRight, CodeXml, Pause, Play, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { createIntro } from "./intro";
import { DEFAULTS } from "./settings";
import { ThermalLogo } from "./thermal-logo";

const stages = ["Mask", "Blur", "Heat"] as const;
const grayscale = [
  [1, 1, 1],
  [0, 0, 0],
];
const frame =
  "mb-7 overflow-hidden rounded-2xl border border-border bg-white text-neutral-900";
const controls =
  "flex flex-wrap items-center justify-center gap-3 sm:justify-between border-neutral-200 border-t p-3 text-sm sm:px-5";
const pill =
  "inline-flex min-h-9 cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 font-medium transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

interface PlaybackProps {
  paused: boolean;
  onToggle: () => void;
  label: string;
}

function Playback({ paused, onToggle, label }: PlaybackProps) {
  return (
    <button
      aria-label={`${paused ? "Play" : "Pause"} ${label}`}
      className="absolute right-2 bottom-2 grid size-9 cursor-pointer place-items-center rounded-full bg-neutral-100 text-black hover:bg-neutral-200 motion-reduce:hidden"
      onClick={onToggle}
      type="button"
    >
      {paused ? <Play size={14} /> : <Pause size={14} />}
    </button>
  );
}

export function ThermalBreakdown() {
  const [stage, setStage] = useState<(typeof stages)[number]>("Heat");
  const [paused, setPaused] = useState(false);
  const settings = {
    ...DEFAULTS,
    diffusion: stage === "Mask" ? 0 : DEFAULTS.diffusion,
    softness: stage === "Heat" ? DEFAULTS.softness : 0,
    palette: stage === "Heat" ? DEFAULTS.palette : grayscale,
  };

  return (
    <div className={frame}>
      <div className="relative aspect-[2/1] sm:aspect-[5/2]">
        <ThermalLogo paused={paused} settings={settings} />
        <Playback
          paused={paused}
          onToggle={() => setPaused(!paused)}
          label="waves"
        />
      </div>
      <div className={controls}>
        <div className="flex rounded-full bg-neutral-100 p-1">
          {stages.map((name) => (
            <button
              aria-pressed={stage === name}
              className={`${pill} aria-pressed:bg-white aria-pressed:shadow-sm`}
              key={name}
              onClick={() => setStage(name)}
              type="button"
            >
              {name}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1">
          <a
            className={pill}
            href="https://github.com/juliorafre/portfolio/tree/main/src/modules/thermal-heatmap"
          >
            <CodeXml size={16} /> Code
          </a>
          <Link
            className={`${pill} bg-neutral-900 text-white hover:bg-neutral-700`}
            href="/thermal-heatmap"
          >
            Live demo <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function ThermalTiming() {
  const [offset, setOffset] = useState(DEFAULTS.hold);
  const [run, setRun] = useState(0);
  const [paused, setPaused] = useState(false);
  const start = DEFAULTS.appearance + offset;
  const unit = 100 / (DEFAULTS.appearance + DEFAULTS.morph);
  return (
    <div className={frame}>
      <div className="relative aspect-[2/1] sm:aspect-[3/1]">
        <ThermalLogo
          intro={createIntro}
          key={run}
          paused={paused}
          settings={{ ...DEFAULTS, hold: offset }}
        />
        <Playback
          paused={paused}
          onToggle={() => setPaused(!paused)}
          label="intro"
        />
      </div>
      <div className="grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-2 px-5 pb-5 font-jetbrains-mono text-xs">
        <span>Spring</span>
        <div className="rounded-full bg-neutral-100">
          <div
            className="h-2 rounded-full bg-pink-500"
            style={{ width: `${DEFAULTS.appearance * unit}%` }}
          />
        </div>
        <span>Morph</span>
        <div className="rounded-full bg-neutral-100">
          <div
            className="h-2 rounded-full bg-blue-600"
            style={{
              marginLeft: `${start * unit}%`,
              width: `${DEFAULTS.morph * unit}%`,
            }}
          />
        </div>
      </div>
      <div className={controls}>
        <label className="flex flex-1 items-center gap-3">
          Offset
          <input
            className="h-9 w-full min-w-20 cursor-pointer accent-neutral-900"
            type="range"
            min={-DEFAULTS.appearance}
            max="0"
            step="0.05"
            value={offset}
            onChange={(e) => setOffset(e.target.valueAsNumber)}
          />
          <output className="w-16 shrink-0 font-jetbrains-mono text-xs">
            {offset.toFixed(2)} s
          </output>
        </label>
        <button
          className={`${pill} bg-neutral-100 motion-reduce:hidden`}
          type="button"
          onClick={() => {
            setPaused(false);
            setRun((n) => n + 1);
          }}
        >
          <RotateCcw size={15} /> Replay intro
        </button>
        <span className="hidden motion-reduce:block">Reduced motion is on</span>
      </div>
    </div>
  );
}
