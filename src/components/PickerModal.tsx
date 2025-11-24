import type { HSL } from "../utils/colorUtils";

interface ColorSliderProps {
  id: string;
  label: string;
  min: number;
  max: number;
  value: number;
  onChange: (value: number) => void;
  background: string;
}

function ColorSlider({
  id,
  label,
  min,
  max,
  value,
  onChange,
  background,
}: ColorSliderProps) {
  return (
    <div style={{ marginBottom: 15 }}>
      <label
        htmlFor={id}
        style={{
          display: "block",
          fontSize: 12,
          marginBottom: 5,
          color: "#333",
          fontFamily: "monospace",
        }}
      >
        {label}
      </label>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value))}
        style={{
          width: "100%",
          height: 20,
          borderRadius: 10,
          background,
          outline: "none",
          appearance: "none",
          WebkitAppearance: "none",
        }}
      />
    </div>
  );
}

interface PresetColor {
  color: string;
  name: string;
}

interface PresetColorButtonProps {
  preset: PresetColor;
  isSelected: boolean;
  onClick: () => void;
}

function PresetColorButton({
  preset,
  isSelected,
  onClick,
}: PresetColorButtonProps) {
  const { color, name } = preset;
  const isLightColor = ["#FFFFFF", "#F5F5F5", "#ECECEC", "#F4F1EC"].includes(
    color,
  );

  return (
    <button
      onClick={onClick}
      style={{
        width: "100%",
        padding: "8px 12px",
        backgroundColor: color,
        border: isSelected ? "3px solid #2196F3" : "2px solid #e0e0e0",
        borderRadius: 6,
        cursor: "pointer",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        fontFamily: "monospace",
        fontSize: 12,
        color: isLightColor ? "#333" : "#fff",
      }}
      aria-label={`Select ${name} color`}
    >
      <span>{name}</span>
      <span>{color}</span>
    </button>
  );
}

interface PickerModalProps {
  hsl: HSL;
  currentColor: string;
  onColorChange: (hue: number, saturation: number, lightness: number) => void;
  onPresetSelect: (color: string) => void;
}

const PRESET_COLORS: PresetColor[] = [
  { color: "#FFFFFF", name: "White" },
  { color: "#000000", name: "Black" },
  { color: "#808080", name: "Gray" },
  { color: "#F5F5F5", name: "White Smoke" },
  { color: "#ECECEC", name: "Light Gray" },
  { color: "#F4F1EC", name: "Linen" },
];

export function PickerModal({
  hsl,
  currentColor,
  onColorChange,
  onPresetSelect,
}: PickerModalProps) {
  const { hue, saturation, lightness } = hsl;

  const hueBackground =
    "linear-gradient(to right, #ff0000 0%, #ffff00 17%, #00ff00 33%, #00ffff 50%, #0000ff 67%, #ff00ff 83%, #ff0000 100%)";

  const saturationBackground = `linear-gradient(to right, hsl(${hue}, 0%, ${lightness}%), hsl(${hue}, 100%, ${lightness}%))`;

  const lightnessBackground = `linear-gradient(to right, hsl(${hue}, ${saturation}%, 0%), hsl(${hue}, ${saturation}%, 50%), hsl(${hue}, ${saturation}%, 100%))`;

  return (
    <div
      style={{
        position: "absolute",
        bottom: 60,
        right: 0,
        backgroundColor: "white",
        borderRadius: 12,
        padding: 20,
        boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
        width: 280,
      }}
    >
      <ColorSlider
        id="hue-slider"
        label="Hue"
        min={0}
        max={360}
        value={hue}
        onChange={(value) => onColorChange(value, saturation, lightness)}
        background={hueBackground}
      />

      <ColorSlider
        id="saturation-slider"
        label="Saturation"
        min={0}
        max={100}
        value={saturation}
        onChange={(value) => onColorChange(hue, value, lightness)}
        background={saturationBackground}
      />

      <ColorSlider
        id="lightness-slider"
        label="Lightness"
        min={0}
        max={100}
        value={lightness}
        onChange={(value) => onColorChange(hue, saturation, value)}
        background={lightnessBackground}
      />

      <div>
        <label
          style={{
            display: "block",
            fontSize: 12,
            marginBottom: 8,
            color: "#333",
            fontWeight: "bold",
            fontFamily: "monospace",
          }}
        >
          Preset Colors
        </label>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          {PRESET_COLORS.map((preset) => (
            <PresetColorButton
              key={preset.color}
              preset={preset}
              isSelected={
                currentColor.toLowerCase() === preset.color.toLowerCase()
              }
              onClick={() => onPresetSelect(preset.color)}
            />
          ))}
        </div>
      </div>

      <style>{`
        input[type="range"]::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: white;
          border: 2px solid #333;
          cursor: pointer;
        }

        input[type="range"]::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: white;
          border: 2px solid #333;
          cursor: pointer;
        }
      `}</style>
    </div>
  );
}
