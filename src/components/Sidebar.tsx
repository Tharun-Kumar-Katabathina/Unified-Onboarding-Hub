"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Dashboard", href: "/" },
  { name: "Documents", href: "/documents" },
  { name: "Appointments", href: "/appointments" },
  { name: "Notifications", href: "/notifications" },
  { name: "Profile", href: "/profile" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 flex-col border-r border-slate-200 bg-white px-4 py-6 md:flex">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase text-slate-500">
          Unified Onboarding Hub
        </p>
        <p className="mt-2 text-lg font-semibold text-slate-900">
          Student Portal
        </p>
      </div>
      <nav className="flex flex-1 flex-col gap-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "rounded-lg px-3 py-2 text-sm font-medium transition",
                isActive
                  ? "bg-slate-900 text-white"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
              )}
            >
              {item.name}
            </Link>
          );
        })}
      </nav>
      <div className="rounded-xl bg-slate-50 p-4 text-xs text-slate-600">
        <p className="font-semibold text-slate-900">Need help?</p>
        <p className="mt-1">
          Contact Student Services or schedule a support call.
        </p>
      </div>
    </aside>
  );
}
