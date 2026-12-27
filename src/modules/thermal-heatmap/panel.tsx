import { Check, Copy, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import { hex, type Parameter, SECTIONS, type Settings } from "./settings";
import styles from "./thermal.module.css";

interface PanelProps {
  settings: Settings;
  onChange: (settings: Settings) => void;
  onReset: () => void;
}

function Palette({
  settings,
  onChange,
}: Pick<PanelProps, "settings" | "onChange">) {
  function change(index: number, color: string) {
    const palette = settings.palette.slice();
    palette[index] = [1, 3, 5].map(
      (start) => Number.parseInt(color.slice(start, start + 2), 16) / 255,
    );
    onChange({ ...settings, palette });
  }

  return (
    <div className={styles.palette}>
      {settings.palette.map((rgb, i) => {
        const label =
          i === 0 ? "Background" : `Intensity ${Math.round((i * 100) / 12)}%`;
        return (
          <input
            aria-label={label}
            key={label}
            onChange={(e) => change(i, e.target.value)}
            title={label}
            type="color"
            value={hex(rgb)}
          />
        );
      })}
    </div>
  );
}

interface SliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
}

function Slider({ label, value, min, max, step, onChange }: SliderProps) {
  const limits = { min, max, step };
  return (
    <div className={styles.row}>
      <span>{label}</span>
      <input
        aria-label={label}
        {...limits}
        onChange={(e) => onChange(e.target.valueAsNumber)}
        style={{
          backgroundSize: `${max === min ? 0 : (100 * (value - min)) / (max - min)}% 4px, 100% 4px`,
        }}
        type="range"
        value={value}
      />
      <input
        aria-label={`Value for ${label}`}
        {...limits}
        defaultValue={value}
        key={value}
        onBlur={(e) => {
          const input = e.currentTarget;
          if (!Number.isFinite(input.valueAsNumber)) {
            input.value = String(value);
            return;
          }
          const rounded = Number(
            (Math.round(input.valueAsNumber / step) * step).toFixed(2),
          );
          const clamped = Math.max(min, Math.min(max, rounded));
          input.value = String(clamped);
          onChange(clamped);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.currentTarget.blur();
          }
        }}
        type="number"
      />
    </div>
  );
}

function CopySettings({ settings }: { settings: Settings }) {
  const [status, setStatus] = useState("");
  const json = JSON.stringify({ version: 2, ...settings }, null, 2);
  useEffect(() => {
    if (!status || status === "manual") {
      return;
    }
    const timer = setTimeout(() => setStatus(""), 2000);
    return () => clearTimeout(timer);
  }, [status]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(json);
      setStatus(json);
    } catch {
      setStatus("manual");
    }
  }
  return (
    <>
      {status === "manual" && (
        <label>
          Select and copy the settings
          <textarea onFocus={(e) => e.target.select()} readOnly value={json} />
        </label>
      )}
      <button
        aria-live="polite"
        className={styles.copy}
        onClick={copy}
        type="button"
      >
        {status === json ? <Check size={16} /> : <Copy size={16} />}
        {status === json ? "Settings copied" : "Copy settings"}
      </button>
    </>
  );
}

export function ThermalPanel({ settings, onChange, onReset }: PanelProps) {
  const minimums: Partial<Record<Parameter, number>> = {
    hold: -settings.appearance,
    max: settings.min,
  };
  function update(key: Parameter, value: number) {
    const next = { ...settings, [key]: value };
    next.hold = Math.max(-next.appearance, next.hold);
    onChange(next);
  }

  return (
    <aside
      className={styles.panel}
      aria-label="Heatmap settings"
      id="heatmap-settings"
    >
      <header>
        <h2>Settings</h2>
        <button onClick={onReset} type="button">
          <RotateCcw size={14} /> Reset
        </button>
      </header>
      <div className={styles.controls}>
        <div className={styles.colors}>
          <h3>Palette</h3>
          <Palette onChange={onChange} settings={settings} />
        </div>
        {SECTIONS.map(({ title, controls }) => (
          <details key={title} open={title === "Diffusion"}>
            <summary>{title}</summary>
            {title === "Intro" && (
              <p>
                A negative offset starts the morph during the bounce. Replay the
                intro to see your changes.
              </p>
            )}
            {controls.map(([key, label, min, max, step]) => (
              <Slider
                key={key}
                label={label}
                max={key === "min" ? settings.max : max}
                min={minimums[key] ?? min}
                onChange={(value) => update(key, value)}
                step={step}
                value={settings[key]}
              />
            ))}
          </details>
        ))}
      </div>
      <footer>
        <CopySettings settings={settings} />
      </footer>
    </aside>
  );
}
