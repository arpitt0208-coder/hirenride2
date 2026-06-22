"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { vehicles } from "@/data/vehicles";
import { SectionHeader } from "./SectionHeader";

const testimonials = vehicles.flatMap((v) =>
  v.reviews.map((r) => ({
    id: `${v.id}-${r.name}`,
    name: r.name,
    text: r.text,
    rating: r.rating,
    vehicle: v.shortTitle,
    date: r.date,
  })),
);

function TestimonialCard({
  item,
}: {
  item: (typeof testimonials)[0];
}) {
  return (
    <article className="glass-card mx-3 w-[340px] shrink-0 rounded-[24px] p-6 md:w-[380px]">
      <div className="mb-4 flex gap-1">
        {Array.from({ length: item.rating }).map((_, i) => (
          <Star key={i} className="size-4 fill-primary-yellow text-primary-yellow" />
        ))}
      </div>
      <p className="text-sm leading-relaxed text-[#475569]">&ldquo;{item.text}&rdquo;</p>
      <div className="mt-5 flex items-center justify-between border-t border-[#E8ECF0] pt-4">
        <div>
          <p className="font-semibold text-dark-navy">{item.name}</p>
          <p className="text-xs text-[#64748B]">{item.date}</p>
        </div>
        <span className="rounded-full bg-primary-yellow/10 px-3 py-1 text-xs font-medium text-primary-yellow">
          {item.vehicle}
        </span>
      </div>
    </article>
  );
}

export function PremiumTestimonials() {
  const doubled = [...testimonials, ...testimonials];

  return (
    <section
      className="premium-section-glow relative overflow-hidden py-20 md:py-28 lg:py-32"
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10 lg:px-12">
        <SectionHeader
          badge="RIDER STORIES"
          title="What Our"
          titleHighlight="Riders Say"
          description="Honest feedback from real riders—rated highly and loved on every trip."
          align="center"
        />
      </div>

      <div className="relative mt-4">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />

        <motion.div
          className="flex w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 40,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {doubled.map((item, i) => (
            <TestimonialCard key={`${item.id}-${i}`} item={item} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
