import { createContext, useContext, useState } from "react";
import { PROGRAMS } from "../data/content";

const ProgramContext = createContext(null);

export function ProgramProvider({ children }) {
  const [selectedProgramId, setSelectedProgramId] = useState(PROGRAMS[0].id);
  return (
    <ProgramContext.Provider value={{ selectedProgramId, setSelectedProgramId }}>
      {children}
    </ProgramContext.Provider>
  );
}

export function useProgramSelection() {
  const ctx = useContext(ProgramContext);
  if (!ctx) throw new Error("useProgramSelection must be used within ProgramProvider");
  return ctx;
}
