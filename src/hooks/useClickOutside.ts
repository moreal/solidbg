import { createEffect, type Accessor } from "solid-js";

/**
 * Detects clicks outside of a referenced element
 * @param element - Returns the element to detect clicks outside of
 * @param onClickOutside - Callback function to execute when clicking outside
 * @param isActive - Whether clicks should currently be detected
 */
export function useClickOutside(
  element: () => HTMLElement | undefined,
  onClickOutside: () => void,
  isActive: Accessor<boolean> = () => true,
) {
  createEffect(isActive, (active) => {
    if (!active) return;

    const handleClickOutside = (event: MouseEvent) => {
      const target = element();
      if (target && !target.contains(event.target as Node)) {
        onClickOutside();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  });
}
