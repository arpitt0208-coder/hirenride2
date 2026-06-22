"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { PremiumIcon } from "@/components/UI/premium-icon";
import { cn } from "@/lib/cn";

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  variant?: "primary" | "outline" | "ghost";
  type?: "button" | "submit";
  icon?: LucideIcon;
  iconPosition?: "left" | "right";
}

export function MagneticButton({
  children,
  href,
  onClick,
  className,
  variant = "primary",
  type = "button",
  icon: Icon,
  iconPosition = "right",
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 20 });
  const springY = useSpring(y, { stiffness: 200, damping: 20 });

  const handleMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * 0.15);
    y.set((e.clientY - cy) * 0.15);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const baseClasses = cn(
    "relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-[20px] px-8 py-4 text-sm font-semibold uppercase tracking-wider transition-colors duration-300",
    variant === "primary" &&
    "bg-primary-yellow text-dark-navy shadow-[0_0_32px_rgba(247,203,70,0.25)] hover:shadow-[0_0_48px_rgba(247,203,70,0.4)]",
    variant === "outline" &&
    "border border-border bg-card text-foreground backdrop-blur-sm hover:border-primary-yellow/40 hover:bg-muted",
    variant === "ghost" &&
    "text-muted-foreground hover:text-primary-yellow",
    className,
  );

  const inner = (
    <>
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <span className="relative z-10 inline-flex items-center gap-2">
        {Icon && iconPosition === "left" && (
          <PremiumIcon icon={Icon} size="sm" hover className={variant === "primary" ? "text-dark-navy" : undefined} />
        )}
        {children}
        {Icon && iconPosition === "right" && (
          <PremiumIcon icon={Icon} size="sm" hover rotateOnHover className={variant === "primary" ? "text-dark-navy" : undefined} />
        )}
      </span>
    </>
  );

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="group inline-block gpu-accelerated"
      data-cursor-hover
    >
      {href ? (
        <Link href={href} className={cn(baseClasses, "group")}>
          {inner}
        </Link>
      ) : (
        <button type={type} onClick={onClick} className={cn(baseClasses, "group")}>
          {inner}
        </button>
      )}
    </motion.div>
  );
}
