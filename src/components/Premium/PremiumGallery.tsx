"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { galleryAccordionItems } from "@/data/gallery";
import { manaliView, rohtangRide } from "@/assets/images/gallery/galleryImages";
import { SectionHeader } from "./SectionHeader";
import { MagneticButton } from "./MagneticButton";

const galleryPreview = [
  ...galleryAccordionItems.slice(0, 4),
  { id: 5, title: "Rohtang Pass", image: rohtangRide, alt: "Ride to Rohtang Pass" },
  { id: 6, title: "Manali Valley", image: manaliView, alt: "Manali valley view" },
];

export function PremiumGallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <section
      className="relative py-20 md:py-28 lg:py-32"
      aria-labelledby="gallery-heading"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10 lg:px-12">
        <SectionHeader
          badge="GALLERY"
          title="Explore Our"
          titleHighlight="Location Gallery"
          description="Manali, Kullu Valley, Leh Ladakh, and more—browse Himalayan destinations captured by our riders."
        />

        <div className="columns-2 gap-4 md:columns-3 md:gap-5 lg:gap-6">
          {galleryPreview.map((item, index) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06, duration: 0.6 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => setLightbox(item.id)}
              className="group relative mb-4 block w-full overflow-hidden rounded-[24px] break-inside-avoid md:mb-5"
              data-cursor-hover
            >
              <div
                className="relative w-full"
                style={{ aspectRatio: index % 3 === 0 ? "3/4" : "4/3" }}
              >
                <Image
                  src={item.image}
                  alt={item.alt ?? item.title}
                  fill
                  quality={90}
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050508]/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="absolute bottom-4 left-4 text-sm font-semibold text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {item.title}
                </span>
              </div>
            </motion.button>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <MagneticButton href="/gallery">Explore Gallery</MagneticButton>
        </div>
      </div>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-background/90 p-4 backdrop-blur-xl dark:bg-[#0A0A0A]/90"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-h-[85vh] max-w-4xl overflow-hidden rounded-[28px]"
              onClick={(e) => e.stopPropagation()}
            >
              {(() => {
                const item = galleryPreview.find((g) => g.id === lightbox);
                if (!item) return null;
                return (
                  <>
                    <Image
                      src={item.image}
                      alt={item.alt ?? item.title}
                      width={1200}
                      height={800}
                      quality={95}
                      className="max-h-[85vh] w-auto object-contain"
                    />
                    <p className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-lg font-semibold text-white">
                      {item.title}
                    </p>
                  </>
                );
              })()}
            </motion.div>
            <Link
              href="/gallery"
              className="absolute bottom-8 rounded-full bg-primary-yellow px-6 py-3 text-sm font-semibold text-dark-navy"
              data-cursor-hover
            >
              View Full Gallery
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
