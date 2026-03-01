"use client";

import { useState, useEffect, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Bookmark } from "lucide-react";
import { fetchPosts } from "@/lib/api";
import StoryCard from "@/components/story-card";

export default function ReadingListPage() {
  const [slugs, setSlugs] = useState(null);

  useEffect(() => {
    try {
      setSlugs(new Set(JSON.parse(localStorage.getItem("cp_bookmarks") ?? "[]")));
    } catch {
      setSlugs(new Set());
    }
  }, []);

  const { data: posts, isLoading } = useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
  });

  const saved = useMemo(() => {
    if (!posts || !slugs) return [];
    return posts.filter((p) => slugs.has(p.slug));
  }, [posts, slugs]);

  return (
    <div className="border-x border-gray-200 dark:border-zinc-800 min-h-screen">
      <div className="border-b border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-6 py-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-zinc-100 flex items-center gap-2">
          <Bookmark size={22} className="text-teal-600" />
          Reading List
        </h1>
        {slugs !== null && (
          <p className="text-sm text-gray-500 dark:text-zinc-500 mt-1">
            {saved.length} {saved.length === 1 ? "story" : "stories"} saved
          </p>
        )}
      </div>

      {isLoading || slugs === null ? (
        <div className="flex items-center justify-center py-20">
          <p className="text-sm text-gray-500 dark:text-zinc-500">Loading...</p>
        </div>
      ) : saved.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center px-6">
          <Bookmark size={40} className="text-gray-300 dark:text-zinc-700 mb-4" />
          <p className="font-semibold text-gray-700 dark:text-zinc-300">No saved stories yet</p>
          <p className="mt-1 text-sm text-gray-500 dark:text-zinc-500">
            Tap the bookmark icon on any story to save it here for later.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-gray-200 dark:divide-zinc-800">
          {saved.map((post) => (
            <StoryCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
