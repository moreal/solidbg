import {
  createContext,
  createSignal,
  type Accessor,
  type ParentProps,
} from "solid-js";

type BackgroundContextType = {
  background: Accessor<string>;
  setBackground: (color: string) => void;
};

export const BackgroundContext = createContext<BackgroundContextType>();

export function BackgroundProvider(props: ParentProps) {
  const [background, setBackground] = createSignal("#fff");

  return (
    <BackgroundContext value={{ background, setBackground }}>
      {props.children}
    </BackgroundContext>
  );
}
