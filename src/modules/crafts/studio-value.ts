"use client";

import { createContext, useContext, useEffect, useRef } from "react";
import { type CraftPath, settings } from "./studio-settings";

interface CraftValue {
  path: CraftPath;
  value: number;
}

export const StudioContext = createContext<CraftValue | null>(null);

export function useCraftValue(path: CraftPath) {
  const current = useContext(StudioContext);
  return current?.path === path ? current.value : settings[path].initial;
}

// Long-lived drag callbacks should pick up changes without restarting the intro.
export function useCraftValueRef(path: CraftPath) {
  const value = useCraftValue(path);
  const latest = useRef(value);
  useEffect(() => {
    latest.current = value;
  }, [value]);
  return latest;
}
