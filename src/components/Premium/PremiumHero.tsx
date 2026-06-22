"use client";

import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import {
  ArrowRight,
  Bike,
  Calendar,
  ChevronDown,
  MapPin,
  Mountain,
  Phone,
  Star,
  Users,
} from "lucide-react";
import { useRef } from "react";
import { bikeImages, podium } from "@/assets/images";
import { homeHeroContent } from "@/data/hero";
import { trustItems } from "@/data/trust";
import { CountUpText } from "@/components/UI/count-up";
import {
  FloatingIcon,
  IconText,
} from "@/components/UI/premium-icon";
import { SplitText } from "@/components/UI/split-text";
import { FloatingParticles } from "./FloatingParticles";
import { MagneticButton } from "./MagneticButton";
import { MouseGlow } from "./MouseGlow";

const Hero3DShowcase = dynamic(
  () =>
    import("@/components/Home/Hero/Hero3DShowcase").then((m) => m.Hero3DShowcase),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full min-h-[280px] items-center justify-center">
        <div className="size-12 animate-pulse rounded-full border-2 border-primary-yellow/30 border-t-primary-yellow" />
      </div>
    ),
  },
);

const heroStats = [
  { value: "10K+", label: "Happy Riders", icon: Users },
  { value: "500+", label: "Premium Bikes", icon: Bike },
  { value: "4.8★", label: "Reviews", icon: Star },
  { value: "24/7", label: "Mountain Support", icon: Mountain },
];

export function PremiumHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.5], [0, 80]);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100dvh] flex-col overflow-hidden"
      aria-label="Hero section"
    >
      <MouseGlow />

      <motion.div className="absolute inset-0 z-0" style={{ y: bgY }}>
        <Image
          src={homeHeroContent.backgroundImage}
          alt="Himalayan mountain peaks at sunrise"
          fill
          priority
          quality={90}
          className="theme-hero-image object-cover"
          sizes="100vw"
        />
        <div className="theme-hero-overlay absolute inset-0" />
        <div className="theme-hero-overlay-side absolute inset-0 opacity-80 dark:opacity-100" />
      </motion.div>

      <FloatingParticles count={35} />
      <FloatingIcon icon={Bike} className="right-[8%] top-[22%] hidden lg:flex" delay={0} />
      <FloatingIcon icon={Mountain} className="left-[6%] top-[38%] hidden lg:flex" delay={1.2} duration={5} />

      <motion.div
        className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-4 pt-28 pb-16 sm:px-6 md:px-10 lg:px-12 lg:pt-32"
        style={{ opacity: contentOpacity, y: contentY }}
      >
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary-yellow/30 bg-primary-yellow/10 px-4 py-1.5 text-xs font-semibold tracking-[0.25em] text-primary-yellow uppercase"
            >
              <Bike className="size-4" strokeWidth={2} aria-hidden="true" />
              {homeHeroContent.slogan}
            </motion.span>

            <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
              <SplitText as="span" by="word" delay={0.4}>
                Each Peak
              </SplitText>
              <br />
              <span className="text-primary-yellow">
                <SplitText as="span" by="word" delay={0.7}>
                  Teaches Something
                </SplitText>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.1 }}
              className="mt-6 max-w-lg text-base leading-relaxed text-white/70 md:text-lg"
            >
              {homeHeroContent.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.3 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                href={homeHeroContent.callToAction.href}
                icon={ArrowRight}
              >
                {homeHeroContent.callToAction.text}
              </MagneticButton>
              <MagneticButton href="/contact" variant="outline" icon={Calendar} iconPosition="left">
                Book Now
              </MagneticButton>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.5 }}
              className="mt-8 flex flex-wrap gap-6 text-sm text-white/50"
            >
              <IconText icon={Phone} className="text-white/50" iconClassName="text-primary-yellow">
                {homeHeroContent.contactInfo.phone}
              </IconText>
              <IconText icon={MapPin} className="text-white/50" iconClassName="text-primary-yellow">
                {homeHeroContent.contactInfo.address}
              </IconText>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto aspect-square w-full max-w-[520px] lg:max-w-none"
          >
            <div className="absolute inset-0 rounded-[30px] bg-gradient-to-br from-primary-yellow/10 via-transparent to-transparent blur-3xl" />
            <Hero3DShowcase
              bikeImage={bikeImages.himalayan}
              podiumImage={podium}
              className="relative h-full min-h-[320px] w-full lg:min-h-[480px]"
            />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4 md:mt-16 md:gap-6"
        >
          {heroStats.map((stat) => {
            const StatIcon = stat.icon;
            return (
              <div
                key={stat.label}
                className="glass-card group rounded-[24px] px-4 py-5 text-center transition-transform duration-300 hover:scale-[1.02] md:px-6 md:py-6"
              >
                <div className="mx-auto mb-2 flex size-10 items-center justify-center rounded-xl bg-primary-yellow/15 transition-transform duration-300 group-hover:scale-110">
                  <StatIcon className="size-5 text-primary-yellow" strokeWidth={2} aria-hidden="true" />
                </div>
                <p className="text-2xl font-bold text-primary-yellow md:text-3xl">
                  <CountUpText value={stat.value} />
                </p>
                <p className="mt-1 text-xs text-muted-foreground uppercase tracking-wider md:text-sm">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="mt-8 flex flex-wrap justify-center gap-3 md:mt-10"
        >
          {trustItems.map((item) => {
            const TrustIcon = item.icon;
            return (
              <span
                key={item.title}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-4 py-2 text-xs text-muted-foreground backdrop-blur-sm transition-all duration-300 hover:border-primary-yellow/30 hover:scale-105"
              >
                <TrustIcon className="size-4 text-primary-yellow" strokeWidth={2} aria-hidden="true" />
                {item.title}
              </span>
            );
          })}
        </motion.div>
      </motion.div>

      <motion.div
        className="relative z-10 flex justify-center pb-8"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      >
        <div className="flex flex-col items-center gap-2 text-white/40">
          <span className="text-xs tracking-[0.2em] uppercase">Scroll</span>
          <ChevronDown className="size-5" />
        </div>
      </motion.div>
    </section>
  );
}
