"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Bookmark, Tag, Megaphone } from "lucide-react";

const tabs = [
  { label: "Home",      href: "/",             icon: Home },
  { label: "Saved",     href: "/reading-list",  icon: Bookmark },
  { label: "Topics",    href: "/topics",        icon: Tag },
  { label: "Campaigns", href: "/campaigns",     icon: Megaphone }
];

export default function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav className="lg:hidden fixed bottom-0 inset-x-0 z-50 flex h-14 bg-white dark:bg-zinc-900 border-t border-gray-200 dark:border-zinc-800">
      {tabs.map(({ label, href, icon: Icon }) => {
        const isActive = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            className={`flex flex-1 flex-col items-center justify-center gap-0.5 text-xs font-medium transition-colors
              ${isActive
                ? "text-teal-600 dark:text-teal-400"
                : "text-gray-500 dark:text-zinc-500 hover:text-gray-900 dark:hover:text-zinc-100"}`}
          >
            <Icon size={20} />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
