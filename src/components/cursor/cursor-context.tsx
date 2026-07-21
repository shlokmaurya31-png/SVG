"use client";

import { createContext, useContext, useState } from "react";

export type CursorLabel = "" | "View" | "Open" | "Explore" | "Play" | "Drag";

type CursorContextValue = {
  label: CursorLabel;
  setLabel: (label: CursorLabel) => void;
};

const CursorContext = createContext<CursorContextValue>({
  label: "",
  setLabel: () => {},
});

export function useCursor() {
  return useContext(CursorContext);
}

export function CursorProvider({ children }: { children: React.ReactNode }) {
  const [label, setLabel] = useState<CursorLabel>("");
  return <CursorContext.Provider value={{ label, setLabel }}>{children}</CursorContext.Provider>;
}
