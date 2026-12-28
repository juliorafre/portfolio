"use client";

import { ArrowLeft, RotateCcw, SlidersHorizontal } from "lucide-react";
import Link from "next/link";
import { type ReactNode, useEffect, useState } from "react";
import { experiments } from "@/lib/seo";
import ui from "../thermal-heatmap/thermal.module.css";
import styles from "./studio.module.css";
import { type CraftPath, settings } from "./studio-settings";
import { Slider } from "./studio-slider";
import { StudioContext } from "./studio-value";

interface StudioProps {
  path: CraftPath;
  children: ReactNode;
}

export default function CraftStudio({ path, children }: StudioProps) {
  const { title, tags } = experiments[path];
  const { hint, initial, ...slider } = settings[path];
  const scroll =
    path === "/text-parallax" || path === "/text-gradient-on-scroll";
  const [open, setOpen] = useState<boolean | null>(null);
  const [value, setValue] = useState(initial);
  const [run, setRun] = useState(0);

  useEffect(() => {
    setOpen(
      window.matchMedia("(min-width: 1024px) and (min-height: 561px)").matches,
    );
  }, []);

  function restart() {
    window.scrollTo({ top: 0, behavior: "instant" });
    setRun((previous) => previous + 1);
  }

  return (
    <div
      className={styles.workspace}
      data-open={open ?? "auto"}
      data-scroll={scroll}
    >
      <div className={ui.chrome}>
        <div className={`${ui.title} ${styles.title}`}>
          <Link href="/#crafts-label" aria-label="Back to Crafts">
            <ArrowLeft size={17} />
          </Link>
          <h1>{title}</h1>
        </div>
      </div>
      <div className={styles.stage} key={run}>
        <StudioContext.Provider value={{ path, value }}>
          {children}
        </StudioContext.Provider>
      </div>
      <div className={ui.chrome}>
        <div className={`${ui.tools} ${styles.tools}`}>
          <button
            type="button"
            onClick={restart}
            aria-label="Restart"
            title="Restart"
          >
            <RotateCcw size={16} />
          </button>
          <button
            type="button"
            aria-expanded={open ?? true}
            aria-controls={open !== false ? "craft-settings" : undefined}
            onClick={() => setOpen(!open)}
          >
            <SlidersHorizontal size={15} /> Settings
          </button>
        </div>
        {open !== false && (
          <aside
            className={`${ui.panel} ${styles.panel}`}
            id="craft-settings"
            aria-label={`${title} settings`}
            data-lenis-prevent=""
          >
            <header>
              <h2>Settings</h2>
              <button
                type="button"
                onClick={() => {
                  setValue(initial);
                  restart();
                }}
              >
                <RotateCcw size={14} /> Reset
              </button>
            </header>
            <div className={`${ui.controls} ${styles.controls}`}>
              <h3>Interaction</h3>
              <Slider {...slider} value={value} onChange={setValue} />
              <h3>How to explore</h3>
              <p>{hint}</p>
              <ul>
                {tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              {path === "/image-showcase" && (
                <p>
                  Inspired by{" "}
                  <a href="https://x.com/bartek_marzec/status/1835432359815958530">
                    @bartek_marzec
                  </a>{" "}
                  ·{" "}
                  <a href="https://codepen.io/juliorafre/pen/QwyeBbP">
                    CodePen
                  </a>
                </p>
              )}
              {path === "/image-preview" && (
                <p>
                  Inspired by{" "}
                  <a href="https://x.com/jakubkrehel">@jakubkrehel</a>
                </p>
              )}
              {path === "/map-interaction" && (
                <p>
                  Inspired by <a href="https://x.com/nitishkmrk">@nitishkmrk</a>
                </p>
              )}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
