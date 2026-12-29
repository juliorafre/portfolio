"use client";

import {
  ArrowLeft,
  BookOpen,
  Pause,
  Play,
  RotateCcw,
  SlidersHorizontal,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { createIntro } from "./intro";
import { ThermalPanel } from "./panel";
import {
  DEFAULTS,
  hex,
  loadSettings,
  type Settings,
  STORAGE_KEY,
} from "./settings";
import styles from "./thermal.module.css";
import { ThermalLogo } from "./thermal-logo";

export default function HeatmapStudio() {
  const [saved, setSettings] = useState<Settings | null>(null);
  const [run, setRun] = useState(0);
  const [paused, setPaused] = useState(false);
  const [open, setOpen] = useState(true);
  const settings = saved ?? DEFAULTS;

  useEffect(() => setSettings(loadSettings()), []);
  useEffect(() => {
    if (!saved) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch {
      // Editing still works when storage is disabled.
    }
  }, [saved]);

  function replay() {
    setPaused(false);
    setRun((n) => n + 1);
  }

  return (
    <div
      className={styles.studio}
      data-open={open}
      style={{ backgroundColor: hex(settings.palette[0]) }}
    >
      <div className={styles.stage}>
        <div data-rise="first" className={styles.title}>
          <Link href="/#crafts-label" aria-label="Back to Crafts">
            <ArrowLeft size={17} />
          </Link>
          <h1>Thermal Heatmap</h1>
          <Link className={styles.tutorial} href="/blog/thermal-heatmap">
            <BookOpen size={15} aria-hidden="true" /> Tutorial
          </Link>
        </div>
        <div data-mobile-block="" data-rise="second" className={styles.artwork}>
          <div
            style={{
              width: `min(${settings.width}px, 100cqw, 174cqh)`,
              aspectRatio: "925/531",
            }}
          >
            {saved && (
              <ThermalLogo
                key={run}
                paused={paused}
                settings={settings}
                intro={createIntro}
              />
            )}
          </div>
        </div>
        <div data-rise="third" className={styles.tools}>
          <button
            className={styles.playback}
            type="button"
            onClick={() => setPaused(!paused)}
            aria-label={paused ? "Play" : "Pause"}
            title={paused ? "Play" : "Pause"}
          >
            {paused ? (
              <Play size={16} fill="currentColor" />
            ) : (
              <Pause size={16} fill="currentColor" />
            )}
          </button>
          <button className={styles.playback} onClick={replay} type="button">
            <RotateCcw size={15} /> Replay intro
          </button>
          <button
            aria-expanded={open}
            aria-controls={open ? "heatmap-settings" : undefined}
            onClick={() => setOpen(!open)}
            type="button"
          >
            <SlidersHorizontal size={15} /> Settings
          </button>
        </div>
      </div>
      {open && (
        <ThermalPanel
          settings={settings}
          onChange={setSettings}
          onReset={() => {
            setSettings(DEFAULTS);
            replay();
          }}
        />
      )}
    </div>
  );
}
