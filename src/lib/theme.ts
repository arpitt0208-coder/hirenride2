export type ThemeMode = "light" | "dark" | "auto";
export type ResolvedTheme = "light" | "dark";

export const THEME_STORAGE_KEY = "hirenride-theme";

/** Daytime window for Auto mode (local time). */
export const DAY_START_HOUR = 6;
export const DAY_END_HOUR = 18;

export const themeColors = {
  light: {
    background: "#F8FAFC",
    card: "#FFFFFF",
    foreground: "#111827",
    accent: "#F7CB46",
    muted: "#64748B",
    border: "rgba(15, 23, 42, 0.08)",
  },
  dark: {
    background: "#0A0A0A",
    card: "#141414",
    foreground: "#FFFFFF",
    accent: "#F7CB46",
    muted: "#94A3B8",
    border: "rgba(255, 255, 255, 0.08)",
  },
} as const;

export function isDaytime(date = new Date()): boolean {
  const hour = date.getHours();
  return hour >= DAY_START_HOUR && hour < DAY_END_HOUR;
}

export function resolveThemeFromMode(mode: ThemeMode, date = new Date()): ResolvedTheme {
  if (mode === "auto") {
    return isDaytime(date) ? "light" : "dark";
  }
  return mode;
}

export function msUntilNextAutoBoundary(date = new Date()): number {
  const next = new Date(date);
  const hour = date.getHours();

  if (hour < DAY_START_HOUR) {
    next.setHours(DAY_START_HOUR, 0, 0, 0);
  } else if (hour < DAY_END_HOUR) {
    next.setHours(DAY_END_HOUR, 0, 0, 0);
  } else {
    next.setDate(next.getDate() + 1);
    next.setHours(DAY_START_HOUR, 0, 0, 0);
  }

  return Math.max(next.getTime() - date.getTime(), 1_000);
}
