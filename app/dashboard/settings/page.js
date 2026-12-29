"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { getTokenFromCookie, removeTokenCookie } from "@/api/client";
import { useDashboardStore } from "@/store/useDashboardStore";
import ChangePassword from "@/components/settings/ChangePassword";
import PageHeader from "@/components/ui/PageHeader";
import { secondaryButton } from "@/components/ui/styles";

export default function SettingsPage() {
  const router = useRouter();
  const { theme, setTheme } = useDashboardStore();
  const [account, setAccount] = useState("");

  useEffect(() => {
    const token = getTokenFromCookie();
    if (!token) return;

    try {
      const payload = JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
      setAccount(payload.email || payload.username || "");
    } catch {
      setAccount("");
    }
  }, []);

  const handleLogout = () => {
    removeTokenCookie();
    router.push("/login");
  };

  return (
    <div className="max-w-4xl">
      <PageHeader title="Make it yours" text="Your account and how MiniDesk looks." />

      <div className="mt-8 border-t border-line">
        <Row title="Account" text="The email you log in with.">
          <p className="break-words text-lg font-medium">{account || "Not available"}</p>
        </Row>

        <Row title="Password" text="You stay logged in on this device.">
          <ChangePassword email={account} />
        </Row>

        <Row title="Theme" text="Saved on this device.">
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <ThemeChoice
              label="Light"
              selected={theme !== "dark"}
              onSelect={() => setTheme("light")}
              page="bg-mist"
              card="bg-white"
              line="bg-black/15"
            />
            <ThemeChoice
              label="Dark"
              selected={theme === "dark"}
              onSelect={() => setTheme("dark")}
              page="bg-[#111111]"
              card="bg-raised"
              line="bg-white/20"
            />
          </div>
        </Row>

        <Row title="Log out" text="You’ll need your email and password to get back in.">
          <button type="button" onClick={handleLogout} className={secondaryButton}>
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Log out
          </button>
        </Row>

        <Row title="Version">
          <p>MVP v1</p>
        </Row>
      </div>
    </div>
  );
}

/* ---------- helpers ---------- */

function Row({ title, text, children }) {
  return (
    <section className="grid gap-4 border-b border-line py-7 md:grid-cols-[16rem_1fr] md:gap-10">
      <div>
        <h2 className="font-display text-xl font-semibold">{title}</h2>
        {text && <p className="mt-1 text-muted">{text}</p>}
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

// A small drawing of the dashboard in each theme
function ThemeChoice({ label, selected, onSelect, page, card, line }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={`cursor-pointer rounded-3xl border-2 p-2 text-left transition-colors ${
        selected ? "border-fg" : "border-line hover:border-muted"
      }`}
    >
      <span aria-hidden="true" className={`flex h-28 overflow-hidden rounded-2xl border border-line ${page}`}>
        <span className="w-1/4 space-y-1.5 bg-night p-2">
          <span className="block h-2 rounded-full bg-white" />
          <span className="block h-2 rounded-full bg-white/20" />
          <span className="block h-2 rounded-full bg-white/20" />
        </span>
        <span className="flex-1 space-y-2 p-3">
          <span className={`block h-3 w-1/2 rounded-full ${line}`} />
          <span className={`block h-14 rounded-lg ${card}`} />
        </span>
      </span>
      <span className="block px-2 pb-1 pt-3 font-medium">{label}</span>
    </button>
  );
}
