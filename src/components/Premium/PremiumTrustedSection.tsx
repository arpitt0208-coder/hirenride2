"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import { socialProofCards } from "@/data/socialProof";
import { CountUpText } from "@/components/UI/count-up";
import { PremiumIcon } from "@/components/UI/premium-icon";
import {
  ScrollReveal,
  StaggerItem,
  StaggerReveal,
} from "@/components/UI/scroll-reveal";
import { SectionHeader } from "./SectionHeader";

function extractHighlight(card: (typeof socialProofCards)[0]) {
  if (card.titleHighlight) {
    return card.titleHighlight;
  }
  return "";
}

export function PremiumTrustedSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="trusted"
      className="premium-section-glow relative overflow-hidden py-20 md:py-28 lg:py-32"
      aria-labelledby="trusted-heading"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-yellow/[0.02] to-transparent" />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10 lg:px-12">
        <SectionHeader
          badge="SOCIAL PROOF"
          icon={ShieldCheck}
          title="Trusted By"
          titleHighlight="Thousands"
          description="You need a great bike at a fair price—we make that simple with handpicked rides, honest reviews, and instant booking."
        />

        <StaggerReveal className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {socialProofCards.map((card) => {
            const Icon = card.icon;
            const highlight = extractHighlight(card);

            return (
              <StaggerItem key={card.id} variant="scale">
                <motion.article
                  whileHover={
                    reduceMotion
                      ? undefined
                      : { y: -8, transition: { duration: 0.4 } }
                  }
                  className="glass-card glass-card-hover group relative h-full overflow-hidden rounded-[28px]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={card.image}
                      alt=""
                      fill
                      quality={90}
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050508] via-[#050508]/40 to-transparent" />
                    <div className="absolute top-4 left-4 flex size-11 items-center justify-center rounded-2xl bg-primary-yellow/20 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                      <PremiumIcon icon={Icon} size="sm" />
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-dark-navy">
                      {card.titleBefore}
                      {highlight && (
                        <CountUpText
                          value={highlight}
                          className="text-primary-yellow"
                        />
                      )}
                      {card.titleAfter}
                      {!highlight && card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                      {card.description}
                    </p>
                  </div>
                </motion.article>
              </StaggerItem>
            );
          })}
        </StaggerReveal>

        <ScrollReveal variant="fade-up" delay={0.2} className="mt-12 text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-8 rounded-[28px] border border-[#E8ECF0] bg-white px-8 py-6 shadow-[0_8px_40px_rgba(15,23,42,0.06)]">
            {socialProofCards.map((card) => {
              const StatIcon = card.icon;
              const highlight = extractHighlight(card);
              return (
                <div key={card.id} className="flex flex-col items-center gap-1.5 text-center">
                  <StatIcon className="size-5 text-primary-yellow" strokeWidth={2} aria-hidden="true" />
                  <p className="text-3xl font-bold text-primary-yellow">
                    <CountUpText value={highlight || card.title || ""} />
                  </p>
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
