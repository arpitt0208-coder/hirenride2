"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useRef } from "react";
import { howItWorksSlides } from "@/data/howItWorks";
import { SectionHeader } from "./SectionHeader";
import { MagneticButton } from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger);

export function PremiumExperience() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      if (!sectionRef.current || !pinRef.current || !imageRef.current) return;

      const slides = textRefs.current.filter(Boolean);
      if (slides.length === 0) return;

      gsap.set(slides, { opacity: 0, y: 30 });
      gsap.set(slides[0], { opacity: 1, y: 0 });

      const images = howItWorksSlides.map((s) => s.image);
      let currentIndex = 0;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: `+=${slides.length * 100}%`,
          pin: pinRef.current,
          scrub: 1,
          anticipatePin: 1,
        },
      });

      slides.forEach((slide, i) => {
        if (i === 0) return;
        tl.to(
          slides[i - 1],
          { opacity: 0, y: -20, duration: 0.5 },
          i,
        ).to(slide, { opacity: 1, y: 0, duration: 0.5 }, i);

        tl.call(
          () => {
            if (currentIndex !== i && imageRef.current) {
              currentIndex = i;
              const img = imageRef.current.querySelector("img");
              if (img) {
                gsap.to(img, {
                  opacity: 0,
                  duration: 0.3,
                  onComplete: () => {
                    img.setAttribute("src", images[i]);
                    gsap.to(img, { opacity: 1, duration: 0.4 });
                  },
                });
              }
            }
          },
          [],
          i,
        );
      });

      return () => {
        tl.kill();
      };
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="relative bg-background"
      aria-labelledby="experience-heading"
    >
      <div className="mx-auto max-w-[1440px] px-4 pt-20 sm:px-6 md:px-10 lg:px-12 lg:pt-28">
        <SectionHeader
          badge="HOW IT WORKS"
          title="Rent."
          titleHighlight="Ride."
          titleAfter="Go."
          description="From scooters to adventure bikes—transparent pricing and pickup when you're ready."
        />
      </div>

      <div ref={pinRef} className="relative min-h-screen">
        <div className="mx-auto grid max-w-[1440px] items-center gap-8 px-4 py-12 sm:px-6 md:grid-cols-2 md:gap-12 md:px-10 lg:px-12">
          <div ref={imageRef} className="relative aspect-[4/5] overflow-hidden rounded-[28px]">
            <Image
              src={howItWorksSlides[0].image}
              alt={howItWorksSlides[0].title}
              fill
              quality={90}
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050508]/60 to-transparent" />
          </div>

          <div className="relative min-h-[280px]">
            {howItWorksSlides.map((slide, index) => {
              const Icon = slide.icon;
              return (
                <div
                  key={slide.id}
                  ref={(el) => {
                    textRefs.current[index] = el;
                  }}
                  className="absolute inset-0 flex flex-col justify-center"
                >
                  <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-primary-yellow/15">
                    <Icon className="size-7 text-primary-yellow" />
                  </div>
                  <span className="text-sm font-semibold tracking-widest text-primary-yellow uppercase">
                    Step {slide.id}
                  </span>
                  <h3 className="mt-2 text-3xl font-bold text-dark-navy md:text-4xl">
                    {slide.title}
                  </h3>
                  <p className="mt-4 max-w-md text-base leading-relaxed text-[#64748B]">
                    {slide.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex justify-center pb-20">
          <MagneticButton href="/explore">Explore</MagneticButton>
        </div>
      </div>
    </section>
  );
}
