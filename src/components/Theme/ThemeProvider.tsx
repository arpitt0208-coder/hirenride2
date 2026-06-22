"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  msUntilNextAutoBoundary,
  resolveThemeFromMode,
  THEME_STORAGE_KEY,
  type ResolvedTheme,
  type ThemeMode,
} from "@/lib/theme";
import { FloatingThemeSwitcher } from "./FloatingThemeSwitcher";
import { ThemeTransition } from "./ThemeTransition";

interface HireNRideThemeContextValue {
  theme: ThemeMode;
  resolvedTheme: ResolvedTheme;
  setTheme: (mode: ThemeMode) => void;
  mounted: boolean;
}

const HireNRideThemeContext = createContext<HireNRideThemeContextValue | null>(
  null,
);

export function useHireNRideTheme() {
  const context = useContext(HireNRideThemeContext);
  if (!context) {
    throw new Error("useHireNRideTheme must be used within HireNRideThemeProvider");
  }
  return context;
}

function readStoredTheme(): ThemeMode {
  if (typeof window === "undefined") return "auto";

  const stored = localStorage.getItem(THEME_STORAGE_KEY);
  if (stored === "light" || stored === "dark" || stored === "auto") {
    return stored;
  }

  return "auto";
}

export function HireNRideThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>("auto");
  const [mounted, setMounted] = useState(false);
  const [autoTick, setAutoTick] = useState(0);

  useEffect(() => {
    setThemeState(readStoredTheme());
    setMounted(true);
  }, []);

  useEffect(() => {
    if (theme !== "auto") return;

    const interval = window.setInterval(() => {
      setAutoTick((tick) => tick + 1);
    }, 60_000);

    const boundary = window.setTimeout(() => {
      setAutoTick((tick) => tick + 1);
    }, msUntilNextAutoBoundary());

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(boundary);
    };
  }, [theme]);

  const resolvedTheme = useMemo(
    () => resolveThemeFromMode(theme),
    [theme, autoTick],
  );

  const setTheme = useCallback((mode: ThemeMode) => {
    setThemeState(mode);
    localStorage.setItem(THEME_STORAGE_KEY, mode);
  }, []);

  const contextValue = useMemo(
    () => ({
      theme,
      resolvedTheme,
      setTheme,
      mounted,
    }),
    [theme, resolvedTheme, setTheme, mounted],
  );

  return (
    <HireNRideThemeContext.Provider value={contextValue}>
      <NextThemesProvider
        attribute="class"
        defaultTheme="light"
        forcedTheme={mounted ? resolvedTheme : undefined}
        enableSystem={false}
        disableTransitionOnChange={false}
        themes={["light", "dark"]}
      >
        <ThemeTransition />
        {children}
        <FloatingThemeSwitcher />
      </NextThemesProvider>
    </HireNRideThemeContext.Provider>
  );
}
