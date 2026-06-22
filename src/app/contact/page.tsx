import type { Metadata } from "next";
import {
  ContactHelpSection,
  ContactHeroSection,
  ContactIntroSection,
} from "@/components/Contact";
import { SiteLayout } from "@/components/Layout";

export const metadata: Metadata = {
  title: "Contact Us | Hire N Ride",
  description:
    "Get in touch with Hire N Ride for bookings, route guidance, bike questions, and on-road support. Our local team is here to help.",
};

export default function ContactPage() {
  return (
    <SiteLayout>
      <ContactHeroSection ctaHref="/explore" />
      <ContactIntroSection />
      <ContactHelpSection />
    </SiteLayout>
  );
}
