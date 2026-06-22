import type { ReactNode } from "react";
import { Footer, Navbar } from "@/components/Layout";
import { PremiumProvider } from "@/components/Premium";
import { WhatsAppContactButton } from "@/components/UI/WhatsAppContactButton";

interface SiteLayoutProps {
  children: ReactNode;
  enableSmoothScroll?: boolean;
}

export function SiteLayout({
  children,
  enableSmoothScroll = true,
}: SiteLayoutProps) {
  const content = (
    <main className="site-premium relative min-h-screen overflow-x-clip bg-background">
      <Navbar variant="premium" />
      <WhatsAppContactButton />
      <div className="relative z-10 mx-auto w-full max-w-full overflow-x-clip">
        {children}
        <Footer variant="premium" />
      </div>
    </main>
  );

  if (enableSmoothScroll) {
    return (
      <PremiumProvider enableCursor={false}>{content}</PremiumProvider>
    );
  }

  return content;
}
