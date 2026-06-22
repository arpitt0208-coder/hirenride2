import {
  PremiumAppPromo,
  PremiumBikeCollection,
  PremiumDestinations,
  PremiumExperience,
  PremiumFeatures,
  PremiumGallery,
  PremiumHelpInfo,
  PremiumHero,
  PremiumProvider,
  PremiumTestimonials,
  PremiumTrustedSection,
} from "@/components/Premium";
import { Footer, Navbar } from "@/components/Layout";
import { WhatsAppContactButton } from "@/components/UI/WhatsAppContactButton";

export default function Home() {
  return (
    <PremiumProvider>
      <main className="site-premium relative min-h-screen overflow-x-clip">
        <Navbar variant="premium" />
        <WhatsAppContactButton />
        <div className="relative z-10 mx-auto w-full max-w-full overflow-x-clip">
          <PremiumHero />
          <PremiumDestinations />
          <PremiumExperience />
          <PremiumBikeCollection />
          <PremiumTrustedSection />
          <PremiumFeatures />
          <PremiumTestimonials />
          <PremiumGallery />
          <PremiumAppPromo />
          <PremiumHelpInfo />
          <Footer variant="premium" />
        </div>
      </main>
    </PremiumProvider>
  );
}
