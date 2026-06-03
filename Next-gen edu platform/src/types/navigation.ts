import type { LucideIcon } from "lucide-react";
import { LayoutDashboard } from "lucide-react";

export type NavId = "dashboard";

export interface NavItem {
  id: NavId;
  label: string;
  icon: LucideIcon;
}

export const NAV_ITEMS: NavItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
  },
];

export const DEFAULT_NAV_ID: NavId = "dashboard";
