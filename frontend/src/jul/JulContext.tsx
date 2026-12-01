import React, { createContext, ReactNode, useContext, useState } from "react";

interface JulState {
  snøfall: boolean;
  setSnøfall: (snøfall: boolean) => void;
}

const SNØFALL_KEY = "jul.snøfall";

const JulContext = createContext<JulState | undefined>(undefined);

export const JulProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [snøfall, setSnøfallState] = useState<boolean>(
    () => localStorage.getItem(SNØFALL_KEY) !== "false",
  );

  const setSnøfall = (nyVerdi: boolean) => {
    localStorage.setItem(SNØFALL_KEY, String(nyVerdi));
    setSnøfallState(nyVerdi);
  };

  return (
    <JulContext.Provider value={{ snøfall, setSnøfall }}>
      {children}
    </JulContext.Provider>
  );
};

export const useJul = (): JulState => {
  const context = useContext(JulContext);
  if (context === undefined) {
    throw new Error("useJul must be used within a JulProvider");
  }
  return context;
};
