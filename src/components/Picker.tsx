import { createSignal, Show, useContext } from "solid-js";
import { BackgroundContext } from "../contexts/background";
import { PickerModal } from "./PickerModal";
import { hexToHSL, hslToHex } from "../utils/colorUtils";
import { useClickOutside } from "../hooks/useClickOutside";

export function Picker() {
  const { background, setBackground } = useContext(BackgroundContext);
  const [isOpen, setIsOpen] = createSignal(false);
  const [isHovered, setIsHovered] = createSignal(false);
  // Follows the background, but can hold a hue or saturation that the
  // background cannot express (e.g. the hue of a gray).
  const [hsl, setHsl] = createSignal(() => hexToHSL(background()));
  let pickerRef: HTMLDivElement | undefined;

  useClickOutside(
    () => pickerRef,
    () => setIsOpen(false),
    isOpen,
  );

  const handleColorChange = (
    hue: number,
    saturation: number,
    lightness: number,
  ) => {
    setHsl({ hue, saturation, lightness });
    setBackground(hslToHex(hue, saturation, lightness));
  };

  const buttonSize = () => (isHovered() || isOpen() ? "55px" : "50px");

  return (
    <div
      ref={pickerRef}
      style={{
        position: "absolute",
        bottom: "10px",
        right: "10px",
      }}
    >
      <button
        onClick={() => setIsOpen((open) => !open)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          width: buttonSize(),
          height: buttonSize(),
          "background-color": background(),
          border: "3px solid white",
          "border-radius": "8px",
          cursor: "pointer",
          "box-shadow": "0 2px 8px rgba(0,0,0,0.2)",
          transition: "width 200ms ease, height 200ms ease",
        }}
        aria-label="Open color picker"
      />

      <Show when={isOpen()}>
        <PickerModal
          hsl={hsl()}
          currentColor={background()}
          onColorChange={handleColorChange}
          onPresetSelect={setBackground}
        />
      </Show>
    </div>
  );
}
