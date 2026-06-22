import type { LucideIcon } from "lucide-react";
import { Award, Bike, Info, MapPinned } from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
  icon: LucideIcon;
}

export const navItems: NavItem[] = [
  { label: "Our Fleet", href: "#fleet", hasDropdown: true, icon: Bike },
  { label: "About Us", href: "#about", hasDropdown: true, icon: Info },
  { label: "Locations", href: "#locations", hasDropdown: true, icon: MapPinned },
  { label: "Earn More", href: "#earn", hasDropdown: true, icon: Award },
];
