"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Bookmark, Tag, Megaphone } from "lucide-react";

const mainLinks = [
  { label: "Home",         href: "/",             icon: Home },
  { label: "Reading List", href: "/reading-list",  icon: Bookmark },
  { label: "Tags",         href: "/topics",        icon: Tag },
  { label: "Campaigns",    href: "/campaigns",     icon: Megaphone }
];

const categoryLinks = [
  { label: "Housing Justice",  slug: "housing-justice" },
  { label: "Climate Action",   slug: "climate-action" },
  { label: "Digital Rights",   slug: "digital-rights" },
  { label: "Public Health",    slug: "public-health" },
  { label: "Labor Rights",     slug: "labor-rights" },
  { label: "Education Access", slug: "education-access" },
  { label: "Infrastructure",   slug: "infrastructure" },
  { label: "Civic Sense",      slug: "civic-sense" },
];

export default function LeftSidebar() {
  const pathname = usePathname();

  return (
    <nav className="space-y-1">
      {mainLinks.map(({ label, href, icon: Icon }) => {
        const isActive = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            className={`cp-nav-link ${isActive ? "cp-nav-link-active" : ""}`}
          >
            <Icon size={18} />
            {label}
          </Link>
        );
      })}

      <div className="px-3 pb-1 pt-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-zinc-500">
          Categories
        </p>
      </div>

      {categoryLinks.map(({ label, slug }) => {
        const href = `/categories/${slug}`;
        const isActive = pathname === href;
        return (
          <Link
            key={slug}
            href={href}
            className={`cp-nav-link text-sm ${isActive ? "cp-nav-link-active" : ""}`}
          >
            # {label}
          </Link>
        );
      })}
    </nav>
  );
}
