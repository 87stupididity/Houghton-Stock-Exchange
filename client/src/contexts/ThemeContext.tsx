import { createContext, useContext, useEffect, useState } from "react";

type Theme = "light" | "dark";
type LayoutComplexity = "simple" | "intermediate" | "expert";

interface ThemeContextType {
  theme: Theme;
  layoutComplexity: LayoutComplexity;
  setTheme: (theme: Theme) => void;
  setLayoutComplexity: (complexity: LayoutComplexity) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [layoutComplexity, setLayoutComplexity] = useState<LayoutComplexity>("simple");

  useEffect(() => {
    const savedTheme = localStorage.getItem("hse-theme") as Theme;
    const savedComplexity = localStorage.getItem("hse-layout") as LayoutComplexity;
    
    if (savedTheme) {
      setTheme(savedTheme);
    }
    if (savedComplexity) {
      setLayoutComplexity(savedComplexity);
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("hse-theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("hse-layout", layoutComplexity);
  }, [layoutComplexity]);

  return (
    <ThemeContext.Provider value={{ theme, layoutComplexity, setTheme, setLayoutComplexity }}>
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