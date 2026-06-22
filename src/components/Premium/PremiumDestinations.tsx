"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Bike, Compass, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { bhuntar, kasol, manali } from "@/assets/images";
import { locationExplorePath } from "@/lib/location-routes";
import { SectionHeader } from "./SectionHeader";

const places = [
  {
    id: 1,
    name: "Manali",
    slug: "manali",
    category: "Himachal Pradesh",
    bikesLabel: "55+ Bikes",
    image: manali,
  },
  {
    id: 2,
    name: "Kasol",
    slug: "kasol",
    category: "Himachal Pradesh",
    bikesLabel: "40+ Bikes",
    image: kasol,
  },
  {
    id: 3,
    name: "Bhuntar",
    slug: "bhuntar",
    category: "Himachal Pradesh",
    bikesLabel: "30+ Bikes",
    image: bhuntar,
  },
];

function LocationCard({
  place,
  index,
}: {
  place: (typeof places)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      whileHover={reduceMotion ? undefined : { y: -8 }}
      className="group glass-card glass-card-hover overflow-hidden rounded-[28px]"
    >
      <Link
        href={locationExplorePath(place.slug)}
        className="block no-underline text-inherit"
        data-cursor-hover
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          <motion.div
            className="absolute inset-[-15%]"
            style={reduceMotion ? undefined : { y: imageY }}
          >
            <Image
              src={place.image}
              alt={`${place.name}, ${place.category}`}
              fill
              quality={90}
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#050508] via-[#050508]/30 to-transparent" />
          <div className="absolute top-4 right-4 flex items-center gap-1.5 rounded-full bg-primary-yellow/20 px-3 py-1.5 text-xs font-semibold text-primary-yellow backdrop-blur-sm">
            <Bike className="size-3.5" />
            {place.bikesLabel}
          </div>
        </div>
        <div className="p-6">
          <div className="flex items-center gap-2 text-xs text-[#64748B]">
            <MapPin className="size-3.5 text-primary-yellow" />
            {place.category}
          </div>
          <h3 className="mt-2 text-2xl font-bold text-dark-navy">{place.name}</h3>
          <span className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-primary-yellow opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <Compass className="size-4" />
            Explore bikes in {place.name}
          </span>
        </div>
      </Link>
    </motion.article>
  );
}

export function PremiumDestinations() {
  return (
    <section
      id="locations"
      className="premium-section-glow relative py-20 md:py-28 lg:py-32"
      aria-labelledby="locations-heading"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10 lg:px-12">
        <SectionHeader
          badge="OUR LOCATIONS"
          title="We're Where You"
          titleHighlight="Need Us"
          description="Explore the places we currently serve across the Himalayas."
        />

        <div className="grid gap-6 md:grid-cols-3 md:gap-8">
          {places.map((place, index) => (
            <LocationCard key={place.id} place={place} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 flex justify-center"
        >
          <div className="glass-card flex items-center gap-4 rounded-[24px] px-6 py-4">
            <div className="flex size-12 items-center justify-center rounded-2xl bg-primary-yellow/15">
              <MapPin className="size-6 text-primary-yellow" />
            </div>
            <div>
              <p className="text-sm text-[#64748B]">Serving across the Himalayas</p>
              <p className="font-semibold text-dark-navy">
                Manali · Kasol · Bhuntar · Leh · Kullu
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
