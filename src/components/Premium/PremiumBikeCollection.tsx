"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { findYourRideGalleryItems } from "@/data/findYourRide";
import { cn } from "@/lib/cn";
import { useTilt } from "@/hooks/use-tilt";
import { SectionHeader } from "./SectionHeader";

const categories = ["All", "Classic", "Adventure", "Sport", "Cruiser"] as const;

function BikeCard({
  item,
  index,
}: {
  item: (typeof findYourRideGalleryItems)[0];
  index: number;
}) {
  const reduceMotion = useReducedMotion();
  const { ref, onMouseMove, onMouseLeave } = useTilt(12);

  return (
    <motion.article
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group relative w-[300px] shrink-0 snap-center sm:w-[340px] md:w-[380px]"
    >
      <Link
        href={item.href}
        className="glass-card glass-card-hover block overflow-hidden rounded-[28px] no-underline"
        data-cursor-hover
      >
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src={item.image}
            alt={item.title}
            fill
            quality={90}
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            sizes="380px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050508] via-transparent to-transparent opacity-80" />
          <div className="absolute right-0 bottom-0 left-0 p-6 transition-transform duration-500 group-hover:translate-y-0">
            <h3 className="text-xl font-bold text-white">{item.title}</h3>
            <p className="mt-2 line-clamp-2 text-sm text-white/60 transition-all duration-500 group-hover:line-clamp-none">
              {item.description}
            </p>
            <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary-yellow">
              {item.ctaText}
              <motion.span
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

export function PremiumBikeCollection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const filteredItems =
    activeFilter === "All"
      ? findYourRideGalleryItems
      : findYourRideGalleryItems.filter((item) => {
        const title = item.title.toLowerCase();
        if (activeFilter === "Classic") return title.includes("classic") || title.includes("bullet");
        if (activeFilter === "Adventure") return title.includes("himalayan");
        if (activeFilter === "Sport") return title.includes("ntorq");
        if (activeFilter === "Cruiser") return title.includes("hunter");
        return true;
      });

  return (
    <section
      id="fleet"
      className="relative overflow-hidden py-20 md:py-28 lg:py-32"
      aria-labelledby="fleet-heading"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10 lg:px-12">
        <SectionHeader
          badge="Premium Safety"
          title="Find Your Perfect Ride"
          titleAfter="For The Journey Ahead"
          description="Pick a category to see what we offer—then jump straight into available models."
        />

        <div className="mb-8 flex flex-wrap gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveFilter(cat)}
              className={cn(
                "rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300",
                activeFilter === cat
                  ? "bg-primary-yellow text-dark-navy shadow-[0_0_24px_rgba(247,203,70,0.3)]"
                  : "border border-border bg-card text-muted-foreground hover:border-primary-yellow/30 hover:text-foreground",
              )}
              data-cursor-hover
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={scrollRef}
        className="horizontal-scroll-section flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 sm:gap-6 sm:px-6 md:px-10 lg:px-12"
      >
        {filteredItems.map((item, index) => (
          <BikeCard key={item.id} item={item} index={index} />
        ))}
      </div>
    </section>
  );
}
