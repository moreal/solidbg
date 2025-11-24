import { useEffect } from "react";
import type { RefObject } from "react";

/**
 * Custom hook that detects clicks outside of a referenced element
 * @param ref - Reference to the element to detect clicks outside of
 * @param onClickOutside - Callback function to execute when clicking outside
 * @param isActive - Whether the hook should be active
 */
export function useClickOutside<T extends HTMLElement>(
  ref: RefObject<T | null>,
  onClickOutside: () => void,
  isActive: boolean = true,
) {
  useEffect(() => {
    if (!isActive) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        onClickOutside();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [ref, onClickOutside, isActive]);
}
