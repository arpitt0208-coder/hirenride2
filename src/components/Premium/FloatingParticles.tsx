"use client";

import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

export function FloatingParticles({ count = 40 }: { count?: number }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const base = i * 9973 + count * 7919;
        return {
          id: i,
          x: Number((seededRandom(base + 1) * 100).toFixed(4)),
          y: Number((seededRandom(base + 2) * 100).toFixed(4)),
          size: Number((seededRandom(base + 3) * 3 + 1).toFixed(2)),
          duration: seededRandom(base + 4) * 8 + 6,
          delay: seededRandom(base + 5) * 4,
        };
      }),
    [count],
  );

  if (!mounted) {
    return null;
  }

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-primary-yellow/30"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.8, 0.2],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
