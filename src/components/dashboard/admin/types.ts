import type { LucideIcon } from "lucide-react";

export interface AdminDashboardUser {
  id: string;
  name: string;
  email: string;
  image: string | null;
  role: string;
}

export interface AdminNavItemConfig {
  title: string;
  href: string;
  icon: LucideIcon;
}
