import { For } from "solid-js";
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

function ColorSlider(props: ColorSliderProps) {
  const handleInput = (
    event: InputEvent & { currentTarget: HTMLInputElement },
  ) => {
    const input = event.currentTarget;
    const value = parseInt(input.value);
    // Put the current value back, so that the slider only moves when
    // `props.value` does. The color may not be able to express the new value.
    input.value = String(props.value);
    props.onChange(value);
  };

  return (
    <div style={{ "margin-bottom": "15px" }}>
      <label
        for={props.id}
        style={{
          display: "block",
          "font-size": "12px",
          "margin-bottom": "5px",
          color: "#333",
          "font-family": "monospace",
        }}
      >
        {props.label}
      </label>
      <input
        id={props.id}
        type="range"
        min={props.min}
        max={props.max}
        value={props.value}
        onInput={handleInput}
        style={{
          width: "100%",
          height: "20px",
          "border-radius": "10px",
          background: props.background,
          outline: "none",
          appearance: "none",
          "-webkit-appearance": "none",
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

function PresetColorButton(props: PresetColorButtonProps) {
  const isLightColor = () =>
    ["#FFFFFF", "#F5F5F5", "#ECECEC", "#F4F1EC"].includes(props.preset.color);

  return (
    <button
      onClick={() => props.onClick()}
      style={{
        width: "100%",
        padding: "8px 12px",
        "background-color": props.preset.color,
        border: props.isSelected ? "3px solid #2196F3" : "2px solid #e0e0e0",
        "border-radius": "6px",
        cursor: "pointer",
        display: "flex",
        "justify-content": "space-between",
        "align-items": "center",
        "font-family": "monospace",
        "font-size": "12px",
        color: isLightColor() ? "#333" : "#fff",
      }}
      aria-label={`Select ${props.preset.name} color`}
    >
      <span>{props.preset.name}</span>
      <span>{props.preset.color}</span>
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

export function PickerModal(props: PickerModalProps) {
  const hueBackground =
    "linear-gradient(to right, #ff0000 0%, #ffff00 17%, #00ff00 33%, #00ffff 50%, #0000ff 67%, #ff00ff 83%, #ff0000 100%)";

  const saturationBackground = () => {
    const { hue, lightness } = props.hsl;
    return `linear-gradient(to right, hsl(${hue}, 0%, ${lightness}%), hsl(${hue}, 100%, ${lightness}%))`;
  };

  const lightnessBackground = () => {
    const { hue, saturation } = props.hsl;
    return `linear-gradient(to right, hsl(${hue}, ${saturation}%, 0%), hsl(${hue}, ${saturation}%, 50%), hsl(${hue}, ${saturation}%, 100%))`;
  };

  return (
    <div
      style={{
        position: "absolute",
        bottom: "60px",
        right: 0,
        "background-color": "white",
        "border-radius": "12px",
        padding: "20px",
        "box-shadow": "0 4px 16px rgba(0,0,0,0.2)",
        width: "280px",
      }}
    >
      <ColorSlider
        id="hue-slider"
        label="Hue"
        min={0}
        max={360}
        value={props.hsl.hue}
        onChange={(value) =>
          props.onColorChange(value, props.hsl.saturation, props.hsl.lightness)
        }
        background={hueBackground}
      />

      <ColorSlider
        id="saturation-slider"
        label="Saturation"
        min={0}
        max={100}
        value={props.hsl.saturation}
        onChange={(value) =>
          props.onColorChange(props.hsl.hue, value, props.hsl.lightness)
        }
        background={saturationBackground()}
      />

      <ColorSlider
        id="lightness-slider"
        label="Lightness"
        min={0}
        max={100}
        value={props.hsl.lightness}
        onChange={(value) =>
          props.onColorChange(props.hsl.hue, props.hsl.saturation, value)
        }
        background={lightnessBackground()}
      />

      <div>
        <label
          style={{
            display: "block",
            "font-size": "12px",
            "margin-bottom": "8px",
            color: "#333",
            "font-weight": "bold",
            "font-family": "monospace",
          }}
        >
          Preset Colors
        </label>
        <div
          style={{
            display: "flex",
            "flex-direction": "column",
            gap: "8px",
          }}
        >
          <For each={PRESET_COLORS}>
            {(preset) => (
              <PresetColorButton
                preset={preset}
                isSelected={
                  props.currentColor.toLowerCase() ===
                  preset.color.toLowerCase()
                }
                onClick={() => props.onPresetSelect(preset.color)}
              />
            )}
          </For>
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
