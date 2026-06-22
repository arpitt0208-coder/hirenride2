import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import Script from "next/script";
import { Providers } from "@/components/Providers";
import { THEME_STORAGE_KEY } from "@/lib/theme";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Hire N Ride | Premium Himalayan Bike Rentals",
  description:
    "Stop dreaming, start riding with Hire N Ride. Fully maintained bikes, transparent pricing, and 24/7 local support for your epic mountain adventure.",
  keywords: [
    "bike rental",
    "Himalayan bikes",
    "Royal Enfield",
    "mountain adventure",
    "Hire N Ride",
  ],
  openGraph: {
    title: "Hire N Ride | Premium Himalayan Bike Rentals",
    description:
      "Your travel partner for premium Himalayan bike rentals. Adventure ready & reliable.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} h-full`}
      suppressHydrationWarning
    >
      <Script
        id="hirenride-theme-init"
        strategy="beforeInteractive"
      >{`(function(){try{var s=localStorage.getItem("${THEME_STORAGE_KEY}");var m=s==="light"||s==="dark"||s==="auto"?s:"auto";var h=new Date().getHours();var r=m==="auto"?(h>=6&&h<18?"light":"dark"):m;if(r==="dark")document.documentElement.classList.add("dark");else document.documentElement.classList.remove("dark");}catch(e){}})();`}</Script>
      <body
        className={`${montserrat.className} site-premium min-h-full overflow-x-clip bg-background font-sans text-foreground antialiased`}
        suppressHydrationWarning
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
