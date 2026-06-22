"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Monitor, Moon, Sun } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/cn";
import type { ThemeMode } from "@/lib/theme";
import { useHireNRideTheme } from "./ThemeProvider";

const modes: {
  id: ThemeMode;
  label: string;
  icon: typeof Sun;
}[] = [
  { id: "light", label: "Light", icon: Sun },
  { id: "dark", label: "Dark", icon: Moon },
  { id: "auto", label: "Auto", icon: Monitor },
];

export function FloatingThemeSwitcher() {
  const { theme, resolvedTheme, setTheme, mounted } = useHireNRideTheme();
  const reduceMotion = useReducedMotion();
  const [expanded, setExpanded] = useState(false);

  if (!mounted) return null;

  const ActiveIcon =
    theme === "auto" ? Monitor : theme === "dark" ? Moon : Sun;

  return (
    <div
      className="fixed bottom-[calc(env(safe-area-inset-bottom,0px)+5.5rem)] left-4 z-50 sm:bottom-8 sm:left-5"
      onMouseLeave={() => setExpanded(false)}
    >
      <motion.div
        layout={!reduceMotion}
        className={cn(
          "glass-nav overflow-hidden rounded-[20px]",
          "border border-border shadow-[0_8px_32px_rgba(15,23,42,0.12)]",
          "dark:shadow-[0_8px_32px_rgba(0,0,0,0.45)]",
        )}
        initial={false}
        animate={{ width: expanded ? "auto" : 52 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex items-center gap-1 p-1.5">
          <motion.button
            type="button"
            onClick={() => setExpanded((open) => !open)}
            className={cn(
              "flex size-10 shrink-0 items-center justify-center rounded-[14px]",
              "bg-primary-yellow/15 text-primary-yellow",
              "transition-colors hover:bg-primary-yellow/25",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-yellow",
            )}
            aria-label="Theme settings"
            aria-expanded={expanded}
            whileTap={reduceMotion ? undefined : { scale: 0.94 }}
          >
            <ActiveIcon className="size-[18px]" aria-hidden="true" />
          </motion.button>

          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, x: -8 }}
                transition={{ duration: 0.25 }}
                className="flex items-center gap-1 pr-1.5"
              >
                {modes.map((mode) => {
                  const Icon = mode.icon;
                  const isActive = theme === mode.id;

                  return (
                    <motion.button
                      key={mode.id}
                      type="button"
                      onClick={() => {
                        setTheme(mode.id);
                        setExpanded(false);
                      }}
                      className={cn(
                        "flex items-center gap-2 rounded-[12px] px-3 py-2 text-xs font-semibold",
                        "transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-yellow",
                        isActive
                          ? "bg-primary-yellow text-[#111827]"
                          : "text-muted-foreground hover:bg-accent hover:text-foreground",
                      )}
                      aria-label={`${mode.label} theme`}
                      aria-pressed={isActive}
                      whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                      layout={!reduceMotion}
                    >
                      <Icon className="size-3.5" aria-hidden="true" />
                      <span className="whitespace-nowrap">{mode.label}</span>
                    </motion.button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      <p className="sr-only" aria-live="polite">
        {theme === "auto"
          ? `Auto theme active. Currently ${resolvedTheme} mode based on local time.`
          : `${theme} theme active.`}
      </p>
    </div>
  );
}
