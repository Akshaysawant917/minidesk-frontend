"use client";

import { usePathname, useRouter } from "next/navigation";
import { LogOut, Menu, Moon, Sun } from "lucide-react";
import { removeTokenCookie } from "@/api/client";
import { useDashboardStore } from "@/store/useDashboardStore";
import { isCurrent, mainNavigation, settingsItem } from "./navigation";

const iconButton =
  "grid h-11 w-11 cursor-pointer place-items-center rounded-xl transition-colors hover:bg-subtle";

export default function DashboardHeader({ onOpenMenu }) {
  const { theme, toggleTheme, sidebarCollapsed } = useDashboardStore();
  const router = useRouter();
  const pathname = usePathname();
  const page = [...mainNavigation, settingsItem].find((item) => item.href && isCurrent(pathname, item.href));

  const handleLogout = () => {
    removeTokenCookie();
    router.push("/login");
  };

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-30 flex h-16 items-center justify-between border-b border-line bg-surface px-3 transition-[left] duration-300 motion-reduce:transition-none sm:px-6 lg:px-8 ${
        sidebarCollapsed ? "lg:left-20" : "lg:left-64"
      }`}
    >
      <div className="flex items-center gap-1">
        <button type="button" onClick={onOpenMenu} aria-label="Open menu" className={`${iconButton} lg:hidden`}>
          <Menu className="h-5 w-5" />
        </button>
        <p className="font-display text-lg font-semibold">{page?.name}</p>
      </div>

      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={theme === "dark" ? "Use light theme" : "Use dark theme"}
          className={iconButton}
        >
          {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>
        <button
          type="button"
          onClick={handleLogout}
          className="flex h-11 cursor-pointer items-center gap-2 rounded-xl px-3.5 font-medium transition-colors hover:bg-subtle"
        >
          <LogOut className="h-5 w-5" aria-hidden="true" />
          Log out
        </button>
      </div>
    </header>
  );
}
