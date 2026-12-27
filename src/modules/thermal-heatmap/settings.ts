export const DEFAULTS = {
  width: 720,
  diffusion: 8,
  softness: 1.1,
  base: 0.59,
  min: 0.18,
  max: 0.98,
  angle: 0,
  amplitudeA: 0.23,
  frequencyA: 10.8,
  speedA: -1.12,
  amplitudeB: 0.12,
  frequencyB: 5,
  speedB: 1.6,
  radius: 21,
  center: 0.8,
  middle: 0.55,
  edge: 0,
  follow: 0.07,
  response: 0.06,
  appearance: 0.8,
  hold: -0.7,
  pulse: 0.75,
  morph: 0.6,
  // Preserve the exact sRGB transfer values until a swatch is edited.
  palette: [
    [1, 1, 1],
    [1, 0.72, 0.98],
    [1, 0.08, 0.8],
    [1, 0.04, 0.25],
    [1, 0.27, 0.04],
    [1, 0.65, 0.02],
    [1, 0.87, 0.12],
    [0.3, 0.83, 0.68],
    [0, 0.62, 0.97],
    [0, 0.35, 0.88],
    [0, 0.18, 0.69],
    [0.01, 0.08, 0.43],
    [0.01, 0.02, 0.23],
  ],
};

export type Settings = typeof DEFAULTS;
export type Parameter = Exclude<keyof Settings, "palette">;

interface Section {
  title: string;
  controls: [Parameter, string, number, number, number][];
}
export const SECTIONS: Section[] = [
  {
    title: "Diffusion",
    controls: [
      ["width", "Width (px)", 240, 1440, 10],
      ["diffusion", "Blur", 0, 32, 0.1],
      ["softness", "Softness", 0, 8, 0.1],
      ["base", "Base intensity", 0, 1, 0.01],
      ["min", "Minimum", 0, 1, 0.01],
      ["max", "Maximum", 0, 1, 0.01],
      ["angle", "Angle (°)", -180, 180, 1],
    ],
  },
  {
    title: "Waves",
    controls: [
      ["amplitudeA", "Amplitude A", 0, 0.8, 0.01],
      ["frequencyA", "Frequency A", 0, 36, 0.1],
      ["speedA", "Speed A", -5, 5, 0.01],
      ["amplitudeB", "Amplitude B", 0, 0.8, 0.01],
      ["frequencyB", "Frequency B", 0, 36, 0.1],
      ["speedB", "Speed B", -5, 5, 0.01],
    ],
  },
  {
    title: "Pointer",
    controls: [
      ["radius", "Radius (%)", 1, 100, 1],
      ["center", "Center", 0, 1, 0.01],
      ["middle", "Midpoint", 0, 1, 0.01],
      ["edge", "Edge", 0, 1, 0.01],
      ["follow", "Follow", 0.01, 1, 0.01],
      ["response", "Response", 0.01, 1, 0.01],
    ],
  },
  {
    title: "Intro",
    controls: [
      ["appearance", "Entrance (s)", 0.1, 3, 0.05],
      ["hold", "Offset (s)", -3, 5, 0.01],
      ["pulse", "Pulse (s)", 0.1, 3, 0.05],
      ["morph", "Morph (s)", 0.1, 4, 0.05],
    ],
  },
];

export const STORAGE_KEY = "portfolio.thermal-heatmap.v1";

export function loadSettings(): Settings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULTS;
    const saved: Settings = JSON.parse(raw);
    if (
      !saved ||
      saved.min > saved.max ||
      !Array.isArray(saved.palette) ||
      saved.palette.length !== DEFAULTS.palette.length ||
      !saved.palette.every(
        (rgb: unknown) =>
          Array.isArray(rgb) &&
          rgb.length === 3 &&
          rgb.every((n) => Number.isFinite(n) && n >= 0 && n <= 1),
      )
    ) {
      return DEFAULTS;
    }
    for (const { controls } of SECTIONS) {
      for (const [key, , min, max] of controls) {
        if (
          !Number.isFinite(saved[key]) ||
          saved[key] < min ||
          saved[key] > max
        ) {
          return DEFAULTS;
        }
      }
    }
    saved.hold = Math.max(-saved.appearance, saved.hold);
    return saved;
  } catch {
    return DEFAULTS;
  }
}

export function hex(rgb: number[]) {
  return `#${rgb
    .map((n) =>
      Math.round(n * 255)
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")}`;
}
