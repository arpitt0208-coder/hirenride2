"use client";

import { HireNRideThemeProvider } from "@/components/Theme";
import type { ReactNode } from "react";

export function Providers({ children }: { children: ReactNode }) {
  return <HireNRideThemeProvider>{children}</HireNRideThemeProvider>;
}
