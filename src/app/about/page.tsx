import type { Metadata } from "next";
import {
  AboutCoreValuesSection,
  AboutCustomerRatingSection,
  AboutHeroSection,
  AboutOurStorySection,
  AboutWhatWeDoSection,
  AboutWhyChooseSection,
} from "@/components/About";
import { SiteLayout } from "@/components/Layout";

export const metadata: Metadata = {
  title: "About Us | Hire N Ride",
  description:
    "Learn about Hire N Ride — your trusted bike rental in Manali and across the Himalayas. Premium bikes, multi-location service, and 24/7 local support.",
};

export default function AboutPage() {
  return (
    <SiteLayout>
      <AboutHeroSection ctaHref="/explore" />
      <AboutWhatWeDoSection />
      <AboutOurStorySection />
      <AboutCoreValuesSection />
      <AboutWhyChooseSection />
      <AboutCustomerRatingSection />
    </SiteLayout>
  );
}
