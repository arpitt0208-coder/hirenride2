"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import {
  helpContactPanel,
  helpDisclaimerContent,
  helpDisclaimerPanel,
  helpFaqItems,
  helpFaqPanel,
} from "@/data/helpInfo";
import { HomeHelpInfoIllustration } from "@/components/Home/HelpInfo/HomeHelpInfoIllustration";
import { SectionHeader } from "./SectionHeader";
import { MagneticButton } from "./MagneticButton";

export function PremiumHelpInfo() {
  const [openId, setOpenId] = useState<string | null>(helpFaqItems[0]?.id ?? null);

  return (
    <section
      className="relative py-20 md:py-28 lg:py-32"
      aria-label="Help and information"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10 lg:px-12">
        <div className="glass-card overflow-hidden rounded-[30px] p-6 sm:p-8 lg:p-12">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <SectionHeader
                badge="HELP & INFORMATION"
                title="We're Here to"
                titleHighlight="Help"
                description="Find quick answers to common questions and important information."
              />
              <HomeHelpInfoIllustration />
            </div>

            <div className="space-y-4">
              <div className="mb-6 flex items-center gap-3">
                {(() => {
                  const FaqIcon = helpFaqPanel.icon;
                  return <FaqIcon className="size-5 text-primary-yellow" />;
                })()}
                <h3 className="text-lg font-bold text-dark-navy">{helpFaqPanel.title}</h3>
              </div>

              {helpFaqItems.map((faq) => {
                const isOpen = openId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="overflow-hidden rounded-[20px] border border-[#E8ECF0] bg-[#FAFAFA]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : faq.id)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                      data-cursor-hover
                    >
                      <span className="font-semibold text-dark-navy">{faq.question}</span>
                      <motion.span animate={{ rotate: isOpen ? 180 : 0 }}>
                        <ChevronDown className="size-5 text-primary-yellow" />
                      </motion.span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <p className="px-5 pb-4 text-sm leading-relaxed text-[#64748B]">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              <div className="mt-6 rounded-[20px] border border-[#E8ECF0] bg-[#FAFAFA] p-5">
                <div className="flex items-center gap-3">
                  {(() => {
                    const DisclaimerIcon = helpDisclaimerPanel.icon;
                    return <DisclaimerIcon className="size-5 text-primary-yellow" />;
                  })()}
                  <h3 className="font-bold text-dark-navy">{helpDisclaimerPanel.title}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                  {helpDisclaimerContent}
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-4 rounded-[20px] border border-primary-yellow/20 bg-primary-yellow/5 p-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-bold text-dark-navy">{helpContactPanel.title}</p>
                  <p className="mt-1 text-sm text-[#64748B]">
                    {helpContactPanel.description}
                  </p>
                </div>
                <MagneticButton href="/contact">{helpContactPanel.cta}</MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
