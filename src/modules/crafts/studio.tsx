"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { experiments } from "@/lib/seo";
import ui from "../thermal-heatmap/thermal.module.css";
import type { CraftPath } from "./paths";
import styles from "./studio.module.css";

interface StudioProps {
  path: CraftPath;
  children: ReactNode;
}

export default function CraftStudio({ path, children }: StudioProps) {
  return (
    <div className={styles.workspace}>
      <div className={ui.chrome}>
        <div data-rise="first" className={`${ui.title} ${styles.title}`}>
          <Link href="/#crafts-label" aria-label="Back to Crafts">
            <ArrowLeft size={17} />
          </Link>
          <h1>{experiments[path].title}</h1>
        </div>
      </div>
      <div data-rise="second" className={styles.stage}>
        {children}
      </div>
      {path === "/image-showcase" && (
        <p data-rise="third" className={styles.credit}>
          Inspired by{" "}
          <a href="https://x.com/bartek_marzec/status/1835432359815958530">
            @bartek_marzec
          </a>{" "}
          · <a href="https://codepen.io/juliorafre/pen/QwyeBbP">CodePen</a>
        </p>
      )}
      {path === "/image-preview" && (
        <p data-rise="third" className={styles.credit}>
          Inspired by <a href="https://x.com/jakubkrehel">@jakubkrehel</a>
        </p>
      )}
      {path === "/map-interaction" && (
        <p data-rise="third" className={styles.credit}>
          Inspired by <a href="https://x.com/nitishkmrk">@nitishkmrk</a>
        </p>
      )}
    </div>
  );
}
