import styles from "../thermal-heatmap/thermal.module.css";

interface SliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
}

export function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
}: SliderProps) {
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
