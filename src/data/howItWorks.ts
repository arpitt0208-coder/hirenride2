import { Bike, Calendar, Flag, ShieldCheck, type LucideIcon } from "lucide-react";
import { bikeImages } from "@/assets/images";
import bookmin from "@/assets/images/bookmin.png";
import pickgo from "@/assets/images/pickgo.webp";
import rentalReadyFleet from "@/assets/images/gallery/rental-ready-fleet.png";

export type HowItWorksSlide = {
  id: number;
  icon: LucideIcon;
  title: string;
  description: string;
  image: string;
};

export const howItWorksSlides: HowItWorksSlide[] = [
  {
    id: 1,
    icon: Bike,
    title: "Choose Your Bike",
    description:
      "Browse our curated fleet—from scooters to adventure bikes—and pick the ride that fits your journey.",
    image: bikeImages.meteor.src,
  },
  {
    id: 2,
    icon: Calendar,
    title: "Select Your Dates",
    description:
      "Reserve your rental online with clear dates, pricing, and pickup—no hidden fees.",
    image: bookmin.src,
  },
  {
    id: 3,
    icon: ShieldCheck,
    title: "Verify Identity",
    description:
      "Complete quick digital KYC so every rider is verified and every trip stays safe.",
    image: rentalReadyFleet.src,
  },
  {
    id: 4,
    icon: Flag,
    title: "Start Your Ride",
    description:
      "Collect your rental and hit the road—Manali, Leh, Spiti, or wherever you're headed.",
    image: pickgo.src,
  },
];
