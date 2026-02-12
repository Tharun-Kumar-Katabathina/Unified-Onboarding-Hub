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

export default function MobileNav() {
  const pathname = usePathname();

  return (
    <div className="flex gap-2 overflow-x-auto pb-2 md:hidden">
      {navItems.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.name}
            href={item.href}
            className={cn(
              "whitespace-nowrap rounded-full border px-3 py-1 text-xs font-medium transition",
              isActive
                ? "border-slate-900 bg-slate-900 text-white"
                : "border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900",
            )}
          >
            {item.name}
          </Link>
        );
      })}
    </div>
  );
}
