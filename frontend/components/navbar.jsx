"use client";

import Link from "next/link";
import { useState } from "react";
import { Search, Menu, X, PenLine } from "lucide-react";
import LeftSidebar from "@/components/left-sidebar";
import UserMenu from "@/components/user-menu";
import { useAuth } from "@/lib/auth-context";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { user, isLoading } = useAuth();

  return (
    <>
      <nav className="fixed inset-x-0 top-0 z-50 h-14 bg-white dark:bg-zinc-900 border-b border-gray-200 dark:border-zinc-800">
        <div className="mx-auto flex h-full max-w-feed items-center gap-3 px-4">
          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 text-gray-500 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-zinc-100 transition-colors"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={20} />
          </button>

          {/* Logo */}
          <Link href="/" className="flex shrink-0 items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded bg-teal-600 text-sm font-bold text-white">
              CP
            </span>
            <span className="hidden font-bold text-gray-900 dark:text-zinc-100 sm:block text-lg leading-none">
              CivicPulse
            </span>
          </Link>

          {/* Search — desktop */}
          <div className="hidden flex-1 max-w-sm mx-4 md:flex">
            <div className="relative w-full">
              <Search
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-zinc-500"
              />
              <input
                type="search"
                placeholder="Search issues, tags, causes..."
                className="w-full rounded-md border border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-800
                           text-gray-900 dark:text-zinc-200 placeholder:text-gray-400 dark:placeholder:text-zinc-500
                           py-2 pl-9 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="flex-1 md:hidden" />

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {/* Mobile search toggle */}
            <button
              className="md:hidden p-2 text-gray-500 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-zinc-100 transition-colors"
              onClick={() => setSearchOpen((s) => !s)}
              aria-label="Toggle search"
            >
              <Search size={20} />
            </button>

            {isLoading ? (
              <div className="h-8 w-8 rounded-full bg-gray-200 dark:bg-zinc-700 animate-pulse" />
            ) : user ? (
              <>
                <Link
                  href="/create"
                  className="hidden sm:flex items-center gap-1.5 rounded-md border border-teal-600 px-3 py-1.5
                             text-sm font-semibold text-teal-600 hover:bg-teal-50 dark:hover:bg-teal-950 transition-colors"
                >
                  <PenLine size={14} />
                  Write
                </Link>
                {/* Mobile write icon */}
                <Link
                  href="/create"
                  className="sm:hidden p-2 text-teal-600 hover:text-teal-700 transition-colors"
                  aria-label="Write a post"
                >
                  <PenLine size={20} />
                </Link>
                <UserMenu />
              </>
            ) : (
              <a
                href={`${process.env.NEXT_PUBLIC_API_URL}/auth/google`}
                className="rounded-md bg-teal-600 px-3 py-1.5 text-sm font-semibold text-white
                           hover:bg-teal-700 transition-colors"
              >
                Sign in with Google
              </a>
            )}
          </div>
        </div>

        {/* Mobile search bar */}
        {searchOpen && (
          <div className="border-b border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 pb-3 md:hidden">
            <input
              type="search"
              placeholder="Search issues, tags, causes..."
              autoFocus
              className="w-full rounded-md border border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-800
                         text-gray-900 dark:text-zinc-200 placeholder:text-gray-400 dark:placeholder:text-zinc-500
                         px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>
        )}
      </nav>

      {/* Mobile slide-in drawer */}
      {menuOpen && (
        <>
          <div
            className="fixed inset-0 z-50 bg-black/40"
            onClick={() => setMenuOpen(false)}
          />
          <div className="fixed left-0 top-0 z-50 h-full w-72 bg-white dark:bg-zinc-900 shadow-xl flex flex-col">
            <div className="flex items-center justify-between border-b border-gray-200 dark:border-zinc-800 p-4">
              <span className="font-bold text-gray-900 dark:text-zinc-100">CivicPulse</span>
              <button
                onClick={() => setMenuOpen(false)}
                className="text-gray-500 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-zinc-100 transition-colors"
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              <LeftSidebar />
            </div>
          </div>
        </>
      )}
    </>
  );
}
