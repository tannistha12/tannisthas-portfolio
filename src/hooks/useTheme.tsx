"use client";

import { createContext, useContext, useEffect, useState } from "react";

interface ThemeContextType {
  crtEnabled: boolean;
  toggleCrt: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [crtEnabled, setCrtEnabled] = useState(() => {
    if (typeof window === "undefined") {
      return true;
    }

    const savedCrt = localStorage.getItem("portfolio-crt");
    return savedCrt !== null ? savedCrt === "true" : true;
  });

  useEffect(() => {
    localStorage.setItem("portfolio-crt", String(crtEnabled));
  }, [crtEnabled]);

  const toggleCrt = () => {
    setCrtEnabled((prev) => !prev);
  };

  return (
    <ThemeContext.Provider value={{ crtEnabled, toggleCrt }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
