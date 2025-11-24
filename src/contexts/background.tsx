import {
  useState,
  createContext,
  type PropsWithChildren,
  type Dispatch,
} from "react";

type BackgroundContextType = {
  background: string;
  setBackground: Dispatch<string>;
};

const noopFn = () => {};

export const BackgroundContext = createContext<BackgroundContextType>({
  background: "#fff",
  setBackground: noopFn,
});

export function BackgroundProvider({ children }: PropsWithChildren) {
  const [background, setBackground] = useState("#fff");

  return (
    <BackgroundContext.Provider value={{ background, setBackground }}>
      {children}
    </BackgroundContext.Provider>
  );
}
