import {
  Bookmark,
  BriefcaseBusiness,
  Clock,
  File,
  FileText,
  Layers,
  LayoutDashboard,
  Settings,
  Sparkles,
  Terminal,
} from "lucide-react";

export const mainNavigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Ask MiniDesk", href: "/dashboard/ai", icon: Sparkles },
  { name: "Tasks", href: "/dashboard/todos", icon: Layers },
  { name: "Notes", href: "/dashboard/notes", icon: FileText },
  { name: "Work logs", href: "/dashboard/worklogs", icon: Clock },
  { name: "Commands", href: "/dashboard/commands", icon: Terminal },
  { name: "Bookmarks", href: "/dashboard/bookmarks", icon: Bookmark },
  { name: "Job tracker", href: "/dashboard/jobs", icon: BriefcaseBusiness },
  { name: "Documents", icon: File, comingSoon: true },
];

export const settingsItem = { name: "Settings", href: "/dashboard/settings", icon: Settings };

export const isCurrent = (pathname, href) =>
  href === "/dashboard" ? pathname === href : pathname.startsWith(href);
