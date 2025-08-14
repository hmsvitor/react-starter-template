import {
  createContext,
  ReactNode,
  type,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

interface ThemeContextValue {
  isDark: boolean;
  theme: "light" | "dark";
  toggle: () => void;
  setTheme: (t: "light" | "dark") => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

function getInitialIsDark() {
  if (typeof window === "undefined") return false;
  const stored = localStorage.getItem("theme") as "light" | "dark" | null;
  if (stored === "light" || stored === "dark") return stored === "dark";
  return (
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  );
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [isDark, setIsDark] = useState(false);

  // Initialize theme on mount
  useEffect(() => {
    setIsDark(getInitialIsDark());
  }, []);

  // Apply/remove the class on <html> for Tailwind dark variants
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("theme", isDark ? "dark" : "light");

    // Debug log
    console.log(
      "Theme changed:",
      isDark ? "dark" : "light",
      "HTML classes:",
      root.classList.toString()
    );
  }, [isDark]);

  // Respond to system changes if user hasn't explicitly chosen
  useEffect(() => {
    const mql = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e: MediaQueryListEvent) => {
      const stored = localStorage.getItem("theme");
      if (!stored) setIsDark(e.matches);
    };
    if (mql.addEventListener) mql.addEventListener("change", onChange);
    else mql.addListener(onChange);
    return () => {
      if (mql.removeEventListener) mql.removeEventListener("change", onChange);
      else mql.removeListener(onChange);
    };
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({
      isDark,
      theme: isDark ? "dark" : "light",
      toggle: () => setIsDark((d) => !d),
      setTheme: (t) => setIsDark(t === "dark"),
    }),
    [isDark]
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
