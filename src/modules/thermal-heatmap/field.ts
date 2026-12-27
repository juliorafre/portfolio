import type { createIntro } from "./intro";
import type { Settings } from "./settings";

// Keep the original paths and scale the 720-unit filter settings uniformly.
export const WIDTH = 925;
export const HEIGHT = 531;
export const SCALE = WIDTH / 720;
export const STOPS = Array.from({ length: 7 }, (_, index) => index / 6);

export function intensity(
  s: number,
  phaseA: number,
  phaseB: number,
  p: Settings,
) {
  const value =
    p.base +
    p.amplitudeA * Math.sin(s * p.frequencyA + phaseA) +
    p.amplitudeB * Math.sin(s * p.frequencyB + phaseB);
  return Math.max(p.min, Math.min(p.max, value));
}

export interface LogoProps {
  settings: Settings;
  paused: boolean;
  intro?: typeof createIntro;
}

export function animateThermalField(svg: SVGSVGElement, initial: LogoProps) {
  let { settings, paused } = initial;
  const group = svg.querySelector<SVGGElement>("mask g");
  const stops = svg.querySelectorAll("linearGradient stop");
  const radial = svg.querySelector("radialGradient");
  const overlay = svg.querySelector("rect[opacity]");
  if (!(group && radial && overlay)) {
    return;
  }

  const intro = initial.intro?.(group, settings);
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const pointer = { x: WIDTH / 2, y: HEIGHT / 2, strength: 0 };
  const target = { ...pointer };
  let visible = false;
  let frame = 0;
  let elapsed = 0;
  let previous: number | undefined;

  let phaseA = 0;
  let phaseB = 0;

  function paint() {
    stops.forEach((stop, i) => {
      stop.setAttribute(
        "stop-opacity",
        String(intensity(STOPS[i], phaseA, phaseB, settings)),
      );
    });
  }

  const tick = (now: number) => {
    const delta = Math.min(0.1, (now - (previous ?? now)) / 1000);
    previous = now;
    if (intro && elapsed < intro.duration()) {
      elapsed += delta;
      intro.time(elapsed, false);
    }
    phaseA += delta * settings.speedA;
    phaseB += delta * settings.speedB;
    paint();

    if (target.strength || pointer.strength) {
      // Match the original 60 Hz response on high refresh displays.
      const follow = 1 - (1 - settings.follow) ** (delta * 60);
      const response = 1 - (1 - settings.response) ** (delta * 60);
      pointer.x += (target.x - pointer.x) * follow;
      pointer.y += (target.y - pointer.y) * follow;
      pointer.strength += (target.strength - pointer.strength) * response;
      if (!target.strength && pointer.strength < 0.001) {
        pointer.strength = 0;
      }
      radial.setAttribute("cx", String(pointer.x));
      radial.setAttribute("cy", String(pointer.y));
      overlay.setAttribute("opacity", String(pointer.strength));
    }
    frame = requestAnimationFrame(tick);
  };

  const move = (event: PointerEvent) => {
    if (motion.matches || paused || (!intro && event.pointerType === "touch")) {
      return;
    }
    const matrix = svg.getScreenCTM();
    if (!matrix) {
      return;
    }
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(
      matrix.inverse(),
    );
    target.x = point.x;
    target.y = point.y;
    target.strength = 1;
    // A tap can end before the browser paints its first frame.
    if (event.type === "pointerdown" && event.pointerType === "touch") {
      pointer.x = point.x;
      pointer.y = point.y;
      pointer.strength = 1;
    }
  };
  const lift = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") target.strength = 0;
  };
  const leave = () => {
    target.strength = 0;
  };

  const sync = () => {
    cancelAnimationFrame(frame);
    previous = undefined;
    if (motion.matches && intro) {
      intro.progress(1, false);
      elapsed = intro.duration();
    }
    if (paused) {
      leave();
      return;
    }
    if (motion.matches || !visible || document.hidden) {
      leave();
      pointer.strength = 0;
      overlay.setAttribute("opacity", "0");
      return;
    }
    frame = requestAnimationFrame(tick);
  };
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  observer.observe(svg);
  motion.addEventListener("change", sync);
  document.addEventListener("visibilitychange", sync);
  svg.addEventListener("pointerdown", move);
  svg.addEventListener("pointerup", lift);
  svg.addEventListener("pointermove", move);
  svg.addEventListener("pointerenter", move);
  svg.addEventListener("pointerleave", leave);
  svg.addEventListener("pointercancel", leave);
  return {
    update(next: LogoProps) {
      settings = next.settings;
      paint();
      if (paused !== next.paused) {
        paused = next.paused;
        sync();
      }
    },
    dispose() {
      intro?.kill();
      cancelAnimationFrame(frame);
      observer.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      svg.removeEventListener("pointerdown", move);
      svg.removeEventListener("pointerup", lift);
      svg.removeEventListener("pointermove", move);
      svg.removeEventListener("pointerenter", move);
      svg.removeEventListener("pointerleave", leave);
      svg.removeEventListener("pointercancel", leave);
    },
  };
}
