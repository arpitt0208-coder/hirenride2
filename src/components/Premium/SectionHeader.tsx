"use client";

import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";
import { IconBadge } from "@/components/UI/premium-icon";
import { ScrollReveal } from "@/components/UI/scroll-reveal";
import { SplitText } from "@/components/UI/split-text";

interface SectionHeaderProps {
  badge?: string;
  icon?: LucideIcon;
  title: string;
  titleHighlight?: string;
  titleAfter?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  badge,
  icon,
  title,
  titleHighlight,
  titleAfter,
  description,
  align = "left",
  className,
}: SectionHeaderProps) {
  const centered = align === "center";

  return (
    <ScrollReveal
      variant="fade-up"
      className={cn(
        "mb-12 md:mb-16",
        centered && "mx-auto max-w-3xl text-center",
        className,
      )}
    >
      {icon && (
        <div
          className={cn(
            "mb-4",
            centered ? "flex justify-center" : "flex justify-start",
          )}
        >
          <IconBadge icon={icon} size="md" badgeSize="md" />
        </div>
      )}
      {badge && (
        <span className="mb-4 inline-block rounded-full border border-primary-yellow/40 bg-primary-yellow/15 px-4 py-1.5 text-xs font-bold tracking-[0.2em] text-[#7A5E00] uppercase dark:border-primary-yellow/30 dark:bg-primary-yellow/10 dark:text-primary-yellow">
          {badge}
        </span>
      )}
      <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
        <SplitText as="span" by="word" delay={0.1}>
          {title}
        </SplitText>
        {titleHighlight && (
          <>
            {" "}
            <span className="text-primary-yellow">
              <SplitText as="span" by="word" delay={0.3}>
                {titleHighlight}
              </SplitText>
            </span>
          </>
        )}
        {titleAfter && (
          <>
            {" "}
            <SplitText as="span" by="word" delay={0.5}>
              {titleAfter}
            </SplitText>
          </>
        )}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg",
            centered && "mx-auto",
          )}
        >
          {description}
        </p>
      )}
    </ScrollReveal>
  );
}
