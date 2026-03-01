"use client";

import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchCampaigns, fetchPosts, fetchSiteStats } from "@/lib/api";
import { categories } from "@/data/mock-data";
import StoryCard from "@/components/story-card";
import RightSidebar from "@/components/right-sidebar";

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const postsQuery = useQuery({ queryKey: ["posts"], queryFn: fetchPosts });
  const campaignsQuery = useQuery({ queryKey: ["campaigns"], queryFn: fetchCampaigns });
  const statsQuery = useQuery({ queryKey: ["site-stats"], queryFn: fetchSiteStats });

  const filteredPosts = useMemo(() => {
    const posts = postsQuery.data ?? [];
    return posts.filter((post) =>
      activeCategory === "All" || post.category === activeCategory
    );
  }, [activeCategory, postsQuery.data]);

  const topTags = useMemo(() => {
    const counts = {};
    for (const post of postsQuery.data ?? []) {
      for (const tag of post.tags) {
        counts[tag] = (counts[tag] ?? 0) + 1;
      }
    }
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8);
  }, [postsQuery.data]);

  return (
    <div className="flex">
      {/* Center feed */}
      <div className="min-w-0 flex-1 border-x border-gray-200 dark:border-zinc-800 min-h-screen">
        {/* Sticky category tab bar */}
        <div className="sticky top-14 z-10 bg-white dark:bg-zinc-900 border-b border-gray-200 dark:border-zinc-800 px-4">
          <div className="flex gap-1 overflow-x-auto py-2 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium transition-colors
                  ${activeCategory === cat
                    ? "bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-400 font-bold"
                    : "text-gray-600 dark:text-zinc-400 hover:bg-gray-100 dark:hover:bg-zinc-800 hover:text-gray-900 dark:hover:text-zinc-100"}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Feed content */}
        {postsQuery.isLoading ? (
          <FeedSkeleton />
        ) : postsQuery.isError ? (
          <FeedError />
        ) : (
          <div className="stagger-in divide-y divide-gray-200 dark:divide-zinc-800">
            {filteredPosts.map((post) => (
              <StoryCard key={post.id} post={post} />
            ))}
            {filteredPosts.length === 0 && (
              <p className="p-10 text-center text-sm text-gray-500 dark:text-zinc-500">
                No stories in this category yet.
              </p>
            )}
          </div>
        )}
      </div>

      {/* Right sidebar */}
      <RightSidebar
        topTags={topTags}
        campaigns={campaignsQuery.data ?? []}
        stats={statsQuery.data ?? null}
      />
    </div>
  );
}

function FeedSkeleton() {
  return (
    <div className="divide-y divide-gray-200 dark:divide-zinc-800 animate-pulse">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="p-5 space-y-3">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-full bg-gray-200 dark:bg-zinc-700" />
            <div className="h-3 w-36 rounded bg-gray-200 dark:bg-zinc-700" />
          </div>
          <div className="ml-8 space-y-2">
            <div className="h-5 w-3/4 rounded bg-gray-200 dark:bg-zinc-700" />
            <div className="flex gap-2">
              <div className="h-4 w-16 rounded bg-gray-100 dark:bg-zinc-800" />
              <div className="h-4 w-20 rounded bg-gray-100 dark:bg-zinc-800" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function FeedError() {
  return (
    <div className="p-10 text-center">
      <p className="font-semibold text-gray-900 dark:text-zinc-100">Could not load stories</p>
      <p className="mt-1 text-sm text-gray-500 dark:text-zinc-500">
        Make sure the API server is running and try refreshing.
      </p>
    </div>
  );
}
