"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export const ICON_ACCENT = "#F7CB46";
export const ICON_STROKE = 2;

export const iconSizeMap = {
  sm: 20,
  md: 24,
  lg: 28,
} as const;

export type IconSize = keyof typeof iconSizeMap;

const sizeClasses: Record<IconSize, string> = {
  sm: "size-5",
  md: "size-6",
  lg: "size-7",
};

interface PremiumIconProps {
  icon: LucideIcon;
  size?: IconSize;
  className?: string;
  color?: string;
  hover?: boolean;
  rotateOnHover?: boolean;
  strokeWidth?: number;
  "aria-hidden"?: boolean;
}

export function PremiumIcon({
  icon: Icon,
  size = "md",
  className,
  color,
  hover = false,
  rotateOnHover = false,
  strokeWidth = ICON_STROKE,
  "aria-hidden": ariaHidden = true,
}: PremiumIconProps) {
  const reduceMotion = useReducedMotion();

  const iconEl = (
    <Icon
      className={cn(
        sizeClasses[size],
        "shrink-0 transition-colors duration-300",
        !color && "text-primary-yellow",
        hover && "transition-transform duration-300",
        className,
      )}
      style={color ? { color } : undefined}
      strokeWidth={strokeWidth}
      aria-hidden={ariaHidden}
    />
  );

  if (!hover || reduceMotion) return iconEl;

  return (
    <motion.span
      className="inline-flex shrink-0 items-center justify-center"
      whileHover={{
        scale: 1.1,
        rotate: rotateOnHover ? 12 : 0,
      }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      {iconEl}
    </motion.span>
  );
}

interface IconBadgeProps extends Omit<PremiumIconProps, "hover"> {
  variant?: "glass" | "solid" | "outline";
  badgeSize?: "sm" | "md" | "lg";
  hover?: boolean;
}

const badgeSizeClasses = {
  sm: "size-9 rounded-xl",
  md: "size-11 rounded-2xl",
  lg: "size-14 rounded-2xl",
} as const;

export function IconBadge({
  icon,
  size = "md",
  variant = "glass",
  badgeSize = "md",
  className,
  hover = true,
  ...iconProps
}: IconBadgeProps) {
  const reduceMotion = useReducedMotion();

  const badge = (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center transition-all duration-300",
        badgeSizeClasses[badgeSize],
        variant === "glass" &&
          "border border-primary-yellow/20 bg-primary-yellow/10 backdrop-blur-sm",
        variant === "solid" && "bg-primary-yellow",
        variant === "outline" &&
          "border border-primary-yellow/30 bg-transparent",
        hover && "group-hover:scale-110 group-hover:border-primary-yellow/40",
        className,
      )}
    >
      <PremiumIcon
        icon={icon}
        size={size}
        className={variant === "solid" ? "text-dark-navy" : undefined}
        {...iconProps}
      />
    </span>
  );

  if (!hover || reduceMotion) return badge;

  return (
    <motion.span
      className="group inline-flex"
      whileHover={{ scale: 1.08 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
    >
      {badge}
    </motion.span>
  );
}

interface IconTextProps {
  icon: LucideIcon;
  children: ReactNode;
  size?: IconSize;
  className?: string;
  iconClassName?: string;
  gap?: "sm" | "md";
  hover?: boolean;
}

export function IconText({
  icon,
  children,
  size = "sm",
  className,
  iconClassName,
  gap = "md",
  hover = true,
}: IconTextProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center",
        gap === "sm" ? "gap-1.5" : "gap-2",
        className,
      )}
    >
      <PremiumIcon
        icon={icon}
        size={size}
        hover={hover}
        className={iconClassName}
      />
      {children}
    </span>
  );
}

interface FloatingIconProps {
  icon: LucideIcon;
  className?: string;
  delay?: number;
  duration?: number;
  size?: IconSize;
}

export function FloatingIcon({
  icon,
  className,
  delay = 0,
  duration = 4,
  size = "lg",
}: FloatingIconProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return (
      <span
        className={cn(
          "pointer-events-none absolute flex items-center justify-center rounded-2xl border border-primary-yellow/20 bg-primary-yellow/10 p-3 backdrop-blur-sm",
          className,
        )}
        aria-hidden="true"
      >
        <PremiumIcon icon={icon} size={size} />
      </span>
    );
  }

  return (
    <motion.span
      className={cn(
        "pointer-events-none absolute flex items-center justify-center rounded-2xl border border-primary-yellow/20 bg-primary-yellow/10 p-3 backdrop-blur-sm",
        className,
      )}
      animate={{ y: [0, -10, 0] }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
      aria-hidden="true"
    >
      <PremiumIcon icon={icon} size={size} />
    </motion.span>
  );
}
