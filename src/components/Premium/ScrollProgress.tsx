"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 right-0 left-0 z-[9999] h-[2px] origin-left bg-primary-yellow shadow-[0_0_12px_rgba(247,203,70,0.6)]"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}
