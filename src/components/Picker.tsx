import { useContext, useState, useRef, useEffect } from "react";
import { BackgroundContext } from "../contexts/background";
import { PickerModal } from "./PickerModal";
import { hexToHSL, hslToHex } from "../utils/colorUtils";
import { useClickOutside } from "../hooks/useClickOutside";

export function Picker() {
  const { background, setBackground } = useContext(BackgroundContext);
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [hsl, setHsl] = useState(hexToHSL(background));
  const pickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setHsl(hexToHSL(background));
  }, [background]);

  const handleCloseModal = () => setIsOpen(false);

  useClickOutside(pickerRef, handleCloseModal, isOpen);

  const handleToggleModal = () => setIsOpen(!isOpen);

  const handleColorChange = (
    newHue: number,
    newSaturation: number,
    newLightness: number,
  ) => {
    const newHsl = {
      hue: newHue,
      saturation: newSaturation,
      lightness: newLightness,
    };
    setHsl(newHsl);
    setBackground(hslToHex(newHue, newSaturation, newLightness));
  };

  const handlePresetSelect = (color: string) => {
    setBackground(color);
  };

  const buttonSize = isHovered || isOpen ? 55 : 50;

  return (
    <div
      ref={pickerRef}
      style={{
        position: "absolute",
        bottom: 10,
        right: 10,
      }}
    >
      <button
        onClick={handleToggleModal}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          width: buttonSize,
          height: buttonSize,
          backgroundColor: background,
          border: "3px solid white",
          borderRadius: 8,
          cursor: "pointer",
          boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
          transition: "width 200ms ease, height 200ms ease",
        }}
        aria-label="Open color picker"
      />

      {isOpen && (
        <PickerModal
          hsl={hsl}
          currentColor={background}
          onColorChange={handleColorChange}
          onPresetSelect={handlePresetSelect}
        />
      )}
    </div>
  );
}
