"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { getTokenFromCookie } from "@/api/client";
import { fontVariables } from "@/app/fonts";
import { useDashboardStore } from "@/store/useDashboardStore";
import Sidebar from "@/components/layout/Sidebar";
import DashboardHeader from "@/components/layout/DashboardHeader";

export default function DashboardLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const sidebarCollapsed = useDashboardStore((state) => state.sidebarCollapsed);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const token = getTokenFromCookie();

    if (!token) {
      router.replace("/login");
      return;
    }

    setCheckingAuth(false);
  }, [router]);

  // Close the mobile menu after moving to another page
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Prevent UI flash
  if (checkingAuth) {
    return null;
  }

  return (
    <div className={`desk ${fontVariables} min-h-screen bg-canvas text-fg`}>
      <Sidebar menuOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      <DashboardHeader onOpenMenu={() => setMenuOpen(true)} />
      <main
        className={`min-h-screen pt-16 transition-[margin] duration-300 motion-reduce:transition-none ${
          sidebarCollapsed ? "lg:ml-20" : "lg:ml-64"
        }`}
      >
        <div className="p-4 sm:p-6 lg:p-8">{children}</div>
      </main>
    </div>
  );
}
