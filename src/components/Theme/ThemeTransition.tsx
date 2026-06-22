"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { themeColors } from "@/lib/theme";
import { useHireNRideTheme } from "./ThemeProvider";

export function ThemeTransition() {
  const { resolvedTheme, mounted } = useHireNRideTheme();
  const reduceMotion = useReducedMotion();
  const previousTheme = useRef(resolvedTheme);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (!mounted || reduceMotion) return;

    if (previousTheme.current === resolvedTheme) return;

    const root = document.documentElement;
    root.classList.add("theme-transitioning");

    setIsAnimating(true);
    previousTheme.current = resolvedTheme;

    const timer = window.setTimeout(() => {
      setIsAnimating(false);
      root.classList.remove("theme-transitioning");
    }, 480);

    return () => {
      window.clearTimeout(timer);
      root.classList.remove("theme-transitioning");
    };
  }, [resolvedTheme, mounted, reduceMotion]);

  if (reduceMotion) return null;

  return (
    <AnimatePresence>
      {isAnimating && (
        <motion.div
          key={resolvedTheme}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.22 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed inset-0 z-[9997]"
          style={{ backgroundColor: themeColors[resolvedTheme].background }}
          aria-hidden="true"
        />
      )}
    </AnimatePresence>
  );
}
