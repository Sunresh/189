// context/StatsContext.tsx
import { createContext, useContext } from "react";

export const StatsContext = createContext<any>(null);

export const useStats = () => {
  const ctx = useContext(StatsContext);
  if (!ctx) throw new Error("useStats must be used within StatsProvider");
  return ctx;
};