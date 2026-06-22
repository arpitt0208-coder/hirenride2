"use client";

import Image from "next/image";
import { appText, manali } from "@/assets/images";
import { appFeatures, appStatCards } from "@/data/appPromo";
import { CountUpText } from "@/components/UI/count-up";
import { ScrollReveal, StaggerItem, StaggerReveal } from "@/components/UI/scroll-reveal";
import { HomeAppDownloadBadges } from "@/components/Home/AppPromo/HomeAppDownloadBadges";
import { HomeAppPhoneMockup } from "@/components/Home/AppPromo/HomeAppPhoneMockup";
import { SectionHeader } from "./SectionHeader";

export function PremiumAppPromo() {
  return (
    <section
      className="relative overflow-hidden py-20 md:py-28 lg:py-32"
      aria-label="Download the Hire N Ride app"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10 lg:px-12">
        <div className="glass-card relative overflow-hidden rounded-[30px]">
          <div className="pointer-events-none absolute inset-0 sm:left-auto sm:w-[55%]" aria-hidden="true">
            <Image
              src={manali}
              alt=""
              fill
              sizes="(max-width: 1024px) 0px, 740px"
              className="object-cover object-[62%_45%] opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-transparent dark:from-[#0A0A0A] dark:via-[#0A0A0A]/90" />
          </div>

          <div className="relative z-10 grid items-center gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-12">
            <div className="lg:col-span-5">
              <SectionHeader
                badge="AVAILABLE NOW"
                title="Hire N Ride Bike Rental"
                description="Download and start your adventure today."
              />

              <div className="mb-6 flex items-center gap-2">
                <Image
                  src={appText}
                  alt="App"
                  width={400}
                  height={244}
                  className="h-10 w-auto sm:h-12"
                />
              </div>

              <StaggerReveal className="flex flex-col gap-3" stagger={0.08}>
                {appFeatures.map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <StaggerItem key={feature.title} variant="fade-up">
                      <article className="flex items-center gap-4 rounded-[20px] border border-[#E8ECF0] bg-white px-4 py-3.5 shadow-sm">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-yellow">
                          <Icon className="size-5 text-dark-navy" strokeWidth={2.2} />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-dark-navy">{feature.title}</p>
                          <p className="text-xs text-[#64748B]">{feature.subtitle}</p>
                        </div>
                      </article>
                    </StaggerItem>
                  );
                })}
              </StaggerReveal>

              <div className="mt-6 flex flex-wrap gap-4">
                {appStatCards.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div
                      key={stat.label}
                      className="flex items-center gap-3 rounded-[20px] border border-[#E8ECF0] bg-white px-4 py-3"
                    >
                      <Icon className="size-5 text-primary-yellow" />
                      <div>
                        <p className="text-lg font-bold text-primary-yellow">
                          <CountUpText value={stat.value} />
                        </p>
                        <p className="text-xs text-[#64748B]">{stat.label}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8">
                <HomeAppDownloadBadges />
              </div>
            </div>

            <ScrollReveal variant="scale" className="flex justify-center lg:col-span-7">
              <HomeAppPhoneMockup />
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
