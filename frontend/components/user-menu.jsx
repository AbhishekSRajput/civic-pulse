"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { LogOut, Settings, Bookmark, FileText, ChevronDown } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import AuthorAvatar from "@/components/author-avatar";

export default function UserMenu() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  // Close on outside click
  useEffect(() => {
    function onMouseDown(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", onMouseDown);
    return () => document.removeEventListener("mousedown", onMouseDown);
  }, []);

  if (!user) return null;

  return (
    <div ref={ref} className="relative">
      {/* Avatar button */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1.5 rounded-full focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-1 dark:focus:ring-offset-zinc-900"
        aria-label="Open user menu"
        aria-expanded={open}
      >
        {user.avatarUrl ? (
          <img
            src={user.avatarUrl}
            alt={user.displayName}
            referrerPolicy="no-referrer"
            className="h-8 w-8 rounded-full object-cover ring-2 ring-gray-200 dark:ring-zinc-700 hover:ring-teal-400 transition-all"
          />
        ) : (
          <AuthorAvatar name={user.displayName} size="md" />
        )}
        <ChevronDown
          size={14}
          className={`hidden sm:block text-gray-400 dark:text-zinc-500 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute right-0 top-11 z-50 w-64 rounded-lg border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 shadow-xl overflow-hidden">

          {/* User identity */}
          <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-100 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-900">
            {user.avatarUrl ? (
              <img
                src={user.avatarUrl}
                alt={user.displayName}
                referrerPolicy="no-referrer"
                className="h-10 w-10 rounded-full object-cover shrink-0"
              />
            ) : (
              <AuthorAvatar name={user.displayName} size="lg" />
            )}
            <div className="min-w-0">
              <p className="text-sm font-semibold text-gray-900 dark:text-zinc-100 truncate">{user.displayName}</p>
              <p className="text-xs text-gray-500 dark:text-zinc-400 truncate">{user.email}</p>
            </div>
          </div>

          {/* Nav links */}
          <div className="py-1">
            <Link
              href="/my-posts"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-zinc-300 hover:bg-gray-50 dark:hover:bg-zinc-700 transition-colors"
            >
              <FileText size={16} className="text-gray-400 dark:text-zinc-500 shrink-0" />
              My Posts
            </Link>
            <Link
              href="/reading-list"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-zinc-300 hover:bg-gray-50 dark:hover:bg-zinc-700 transition-colors"
            >
              <Bookmark size={16} className="text-gray-400 dark:text-zinc-500 shrink-0" />
              Reading List
            </Link>
            <Link
              href="/settings"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-zinc-300 hover:bg-gray-50 dark:hover:bg-zinc-700 transition-colors"
            >
              <Settings size={16} className="text-gray-400 dark:text-zinc-500 shrink-0" />
              Settings
            </Link>
          </div>

          {/* Sign out */}
          <div className="border-t border-gray-100 dark:border-zinc-700 py-1">
            <button
              onClick={() => { logout(); setOpen(false); }}
              className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
            >
              <LogOut size={16} className="shrink-0" />
              Sign out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
