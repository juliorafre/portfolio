"use client";

import { play, setEnabled, unlock } from "@anaarsonist/ruido";
import { wood } from "@anaarsonist/ruido/themes/wood";
import {
  createContext,
  type PointerEvent,
  type ReactNode,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { cn } from "@/lib/utils";
import { AnimationOrchestrator } from "./animations/animation-orchestrator";

import styles from "./sound-toggle.module.css";

const preference = "home-sounds";
const quiet = { theme: wood, emphasis: "subtle", volume: 0.45 } as const;

interface SoundControls {
  enabled: boolean;
  toggle: () => void;
}

const SoundContext = createContext<SoundControls | null>(null);

interface HomeSoundsProps {
  children: ReactNode;
  className: string;
}

export function HomeSounds({ children, className }: HomeSoundsProps) {
  const [enabled, setSound] = useState(false);
  const hovered = useRef<Element | null>(null);
  const lastTick = useRef(-Infinity);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(preference) === "on";
      setEnabled(saved);
      setSound(saved);
    } catch {
      // Storage can be disabled in private browsing.
    }
  }, []);

  function toggle() {
    const next = !enabled;
    setSound(next);
    setEnabled(next);
    if (next) {
      void unlock();
      play("toggle", quiet);
    }
    try {
      localStorage.setItem(preference, next ? "on" : "off");
    } catch {
      // The switch still works for this visit.
    }
  }

  // Pointer movement excludes touch and avoids ticks while scrolling a list.
  function handleMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || !(event.target instanceof Element)) {
      return;
    }
    const target = event.target.closest("a[href], button:not([aria-pressed])");
    if (target === hovered.current) return;
    hovered.current = target;
    if (!target || event.timeStamp - lastTick.current < 140) return;
    lastTick.current = event.timeStamp;
    play("type", { ...quiet, volume: 0.18 });
  }

  return (
    <SoundContext.Provider value={{ enabled, toggle }}>
      <AnimationOrchestrator
        className={className}
        onClickCapture={(event) => {
          if (!enabled || !(event.target instanceof Element)) return;
          const link = event.target.closest("a[href]");
          if (!link) return;
          const isCraft = link.closest('[aria-labelledby="crafts-label"]');
          play(isCraft ? "open" : "tap", quiet);
        }}
        onPointerMove={enabled ? handleMove : undefined}
        sessionKey="homePageAnimation"
      >
        {children}
      </AnimationOrchestrator>
    </SoundContext.Provider>
  );
}

export function useCopySound() {
  const sounds = useContext(SoundContext);
  return () => {
    if (sounds?.enabled) play("success", quiet);
  };
}

interface SoundToggleProps {
  className?: string;
}

export function SoundToggle({ className }: SoundToggleProps) {
  const sounds = useContext(SoundContext);
  if (!sounds) return null;
  return (
    <button
      aria-label="Interaction sounds"
      aria-pressed={sounds.enabled}
      className={cn(styles.toggle, className)}
      onClick={sounds.toggle}
      title={sounds.enabled ? "Mute sounds" : "Enable sounds"}
      type="button"
    >
      <svg aria-hidden="true" height="18" viewBox="0 0 24 24" width="18">
        <path
          d="M3.5 7.5H6l5-3.7a1.2 1.2 0 0 1 1.9 1v14.4a1.2 1.2 0 0 1-1.9 1l-5-3.7H3.5A2.5 2.5 0 0 1 1 14v-4a2.5 2.5 0 0 1 2.5-2.5Z"
          fill="currentColor"
        />
        <g
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="2"
        >
          <g className={styles.waves}>
            <path d="M16 8.4a5.2 5.2 0 0 1 0 7.2" pathLength="1" />
            <path d="M19 5.2a9.6 9.6 0 0 1 0 13.6" pathLength="1" />
          </g>
          <g className={styles.cross}>
            <path d="m17 9.8 4.4 4.4" pathLength="1" />
            <path d="m21.4 9.8-4.4 4.4" pathLength="1" />
          </g>
        </g>
      </svg>
    </button>
  );
}
