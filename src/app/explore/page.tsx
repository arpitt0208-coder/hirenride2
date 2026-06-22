import type { Metadata } from "next";
import {
  BrowseVehiclesSection,
  ExploreHeroSection,
} from "@/components/Explore";
import { SiteLayout } from "@/components/Layout";
import { browseVehicles } from "@/data/vehicles";

export const metadata: Metadata = {
  title: "Explore Bike Models | Hire N Ride",
  description:
    "Browse our trusted fleet of Himalayan bikes. Well maintained, locally guided, and ready to book in minutes.",
};

export default function ExplorePage() {
  return (
    <SiteLayout>
      <ExploreHeroSection />

      <section
        id="bike-models"
        className="scroll-mt-24 px-4 py-10 sm:px-6 sm:py-12 lg:px-16 xl:px-20"
        aria-label="Browse available vehicles"
      >
        <div className="mx-auto w-full max-w-[1280px]">
          <div className="text-center">
            <h2 className="text-[28px] font-extrabold leading-[1.12] tracking-tight text-foreground sm:text-[32px]">
              Browse Available Vehicles
            </h2>
            <p className="mx-auto mt-3 max-w-[640px] text-[15px] font-medium leading-[1.7] text-muted-foreground">
              Choose from our wide range of well-maintained bikes and scooters
            </p>
          </div>

          <BrowseVehiclesSection vehicles={browseVehicles} />
        </div>
      </section>
    </SiteLayout>
  );
}
