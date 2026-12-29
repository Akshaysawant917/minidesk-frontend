"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useDashboardStore } from "@/store/useDashboardStore";
import { isCurrent, mainNavigation, settingsItem } from "./navigation";

function NavItem({ item, active, collapsed }) {
  const Icon = item.icon;
  // When collapsed, names stay available to screen readers and as tooltips
  const label = <span className={`truncate ${collapsed ? "lg:sr-only" : ""}`}>{item.name}</span>;
  const layout = `flex items-center gap-3 rounded-xl px-3.5 py-3 ${collapsed ? "lg:justify-center" : ""}`;

  if (item.comingSoon) {
    return (
      <div className={`${layout} text-haze/70`} title={`${item.name}, coming soon`}>
        <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
        {label}
        <span className={`rounded-full bg-white/10 px-2 text-sm ${collapsed ? "lg:hidden" : ""}`}>Soon</span>
      </div>
    );
  }

  return (
    <Link
      href={item.href}
      title={collapsed ? item.name : undefined}
      aria-current={active ? "page" : undefined}
      className={`${layout} transition-colors ${
        active ? "bg-white font-semibold text-night" : "text-haze hover:bg-white/10 hover:text-white"
      }`}
    >
      <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
      {label}
    </Link>
  );
}

export default function Sidebar({ menuOpen, onClose }) {
  const pathname = usePathname();
  const { sidebarCollapsed: collapsed, toggleSidebar } = useDashboardStore();

  return (
    <>
      {menuOpen && <div className="fixed inset-0 z-40 bg-black/60 lg:hidden" onClick={onClose} />}

      <aside
        onKeyDown={(event) => event.key === "Escape" && onClose()}
        className={`fixed left-0 top-0 z-50 h-dvh w-64 flex-col bg-night text-mist transition-[width] duration-300 motion-reduce:transition-none lg:flex dark:border-r dark:border-line ${
          menuOpen ? "flex" : "hidden"
        } ${collapsed ? "lg:w-20" : ""}`}
      >
        <div className={`flex h-16 shrink-0 items-center justify-between px-4 ${collapsed ? "lg:justify-center" : ""}`}>
          <Link href="/dashboard" className={`flex items-center gap-2.5 rounded-lg ${collapsed ? "lg:hidden" : ""}`}>
            <span
              aria-hidden="true"
              className="grid h-8 w-8 place-items-center rounded-lg bg-white font-display text-lg font-bold text-night"
            >
              M
            </span>
            <span className="font-display text-xl font-semibold">MiniDesk</span>
          </Link>
          <button
            type="button"
            onClick={toggleSidebar}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="hidden h-10 w-10 cursor-pointer place-items-center rounded-lg text-haze transition-colors hover:bg-white/10 hover:text-white lg:grid"
          >
            {collapsed ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="grid h-11 w-11 place-items-center rounded-lg lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav aria-label="Main" className="scrollbar-hide flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {mainNavigation.map((item) => (
            <NavItem
              key={item.name}
              item={item}
              collapsed={collapsed}
              active={!item.comingSoon && isCurrent(pathname, item.href)}
            />
          ))}
        </nav>

        <div className="shrink-0 border-t border-white/10 p-3">
          <NavItem item={settingsItem} collapsed={collapsed} active={isCurrent(pathname, settingsItem.href)} />
        </div>
      </aside>
    </>
  );
}
