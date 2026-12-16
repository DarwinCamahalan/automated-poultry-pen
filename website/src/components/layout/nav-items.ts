import { Gauge, History, Images, type LucideIcon } from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

export const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Dashboard", icon: Gauge },
  { href: "/graphs", label: "Charts", icon: History },
  { href: "/gallery", label: "Images", icon: Images },
];
