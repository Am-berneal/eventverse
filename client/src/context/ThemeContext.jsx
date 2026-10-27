import { createContext, useContext, useEffect, useLayoutEffect, useState } from "react";
import { themes, DEFAULT_THEME } from "../lib/themes";

const ThemeContext = createContext(null);
const KEY = "ev-theme";

const readSaved = () => {
  try {
    const t = localStorage.getItem(KEY);
    return themes.some((x) => x.id === t) ? t : DEFAULT_THEME;
  } catch {
    return DEFAULT_THEME;
  }
};

// Reads the live token values so JS-drawn things (QR codes, charts) match the theme
const readColors = () => {
  const s = getComputedStyle(document.documentElement);
  const v = (n) => s.getPropertyValue(`--color-${n}`).trim();
  return { ink: v("ink"), surface: v("surface"), brand: v("brand"), brandSoft: v("brand-soft"), neon: v("neon"), hot: v("hot") };
};

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(readSaved);
  const [colors, setColors] = useState(() => ({}));

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    setColors(readColors());
    // Phone status bar color
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", readColors().ink);
  }, [theme]);

  useEffect(() => {
    try { localStorage.setItem(KEY, theme); } catch { /* private mode */ }
  }, [theme]);

  const setTheme = (id) => {
    // Smooth cross-fade between themes where the browser supports it
    if (document.startViewTransition) document.startViewTransition(() => setThemeState(id));
    else setThemeState(id);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, colors, current: themes.find((t) => t.id === theme) }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
