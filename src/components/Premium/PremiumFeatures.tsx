"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import {
  BadgeCheck,
  CreditCard,
  Headphones,
  Mountain,
  ShieldCheck,
  Users,
  Zap,
} from "lucide-react";
import backBg from "@/assets/images/back.png";
import biker from "@/assets/images/gallery/biker.webp";
import bike from "@/assets/images/bike.png";
import support from "@/assets/images/support.png";
import fee from "@/assets/images/fee.webp";
import kyc from "@/assets/images/kyc.webp";
import card from "@/assets/images/card.webp";
import {
  StaggerItem,
  StaggerReveal,
} from "@/components/UI/scroll-reveal";
import { IconBadge } from "@/components/UI/premium-icon";
import { SectionHeader } from "./SectionHeader";

const features: {
  title: string;
  highlight?: string;
  body: string;
  image: typeof biker;
  badge?: string;
  large?: boolean;
  icon: LucideIcon;
}[] = [
    {
      title: "Complete Ride Details",
      highlight: "Ride Details",
      body: "Check bike condition, pickup location & pricing before you book.",
      image: biker,
      large: true,
      icon: Mountain,
    },
    {
      title: "Insured Rides Only",
      highlight: "Insured Rides",
      body: "Every bike comes with valid government insurance for peace of mind.",
      image: bike,
      badge: "100% Government Insured",
      large: true,
      icon: ShieldCheck,
    },
    {
      title: "Contact Us & Support",
      body: "Real people. Real help. Available 24/7 across the Himalayas.",
      image: support,
      icon: Headphones,
    },
    {
      title: "Transparent Pricing, Zero Surprises",
      body: "No hidden fees. What you see is what you pay.",
      image: fee,
      icon: CreditCard,
    },
    {
      title: "Instant Booking & KYC",
      body: "Verify and ride in minutes with our digital KYC process.",
      image: kyc,
      icon: Zap,
    },
    {
      title: "Community, Not Just Customers",
      body: "Join riders who share tips, routes, and unforgettable stories.",
      image: card,
      icon: Users,
    },
  ];

export function PremiumFeatures() {
  return (
    <section
      id="about"
      className="premium-section-glow relative overflow-hidden py-20 md:py-28 lg:py-32"
      aria-label="What makes us different"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url(${backBg.src})`,
          backgroundSize: "100% auto",
          backgroundPosition: "top",
          backgroundRepeat: "no-repeat",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10 lg:px-12">
        <SectionHeader
          badge="THE DIFFERENCE"
          icon={BadgeCheck}
          title="Here's What"
          titleHighlight="Makes Us Different"
          description="We're more than a bike rental. We're your trusted riding partner. From maintained rides to local guides, we make sure your journey is safe, smooth, and unforgettable."
          align="center"
        />

        <StaggerReveal className="grid gap-5 lg:grid-cols-2 lg:gap-6" stagger={0.08}>
          {features.slice(0, 2).map((f) => (
            <StaggerItem key={f.title} variant="scale">
              <motion.article
                whileHover={{ y: -6 }}
                className="glass-card glass-card-hover group overflow-hidden rounded-[28px]"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src={f.image}
                    alt=""
                    fill
                    quality={90}
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050508] via-[#050508]/40 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <IconBadge icon={f.icon} size="sm" badgeSize="sm" />
                  </div>
                </div>
                <div className="p-6 md:p-8">
                  {f.badge && (
                    <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-primary-yellow/15 px-3 py-1 text-xs font-semibold text-primary-yellow">
                      <ShieldCheck className="size-3.5" strokeWidth={2} aria-hidden="true" />
                      {f.badge}
                    </span>
                  )}
                  <h3 className="text-xl font-bold text-dark-navy md:text-2xl">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{f.body}</p>
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerReveal>

        <StaggerReveal
          className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-4"
          stagger={0.06}
        >
          {features.slice(2).map((f) => (
            <StaggerItem key={f.title} variant="fade-up">
              <motion.article
                whileHover={{ y: -6 }}
                className="glass-card glass-card-hover group h-full overflow-hidden rounded-[24px]"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={f.image}
                    alt=""
                    fill
                    quality={90}
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="280px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050508] to-transparent" />
                  <div className="absolute top-3 left-3">
                    <IconBadge icon={f.icon} size="sm" badgeSize="sm" />
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-base font-bold text-dark-navy">{f.title}</h3>
                  <p className="mt-2 text-sm text-[#64748B]">{f.body}</p>
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
