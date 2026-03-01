"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { fetchPosts } from "@/lib/api";

export default function TopicsPage() {
  const { data: posts, isLoading } = useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
  });

  const tags = (() => {
    if (!posts) return [];
    const counts = {};
    for (const post of posts) {
      for (const tag of post.tags) {
        counts[tag] = (counts[tag] ?? 0) + 1;
      }
    }
    return Object.entries(counts).sort((a, b) => b[1] - a[1]);
  })();

  return (
    <div className="border-x border-gray-200 dark:border-zinc-800 min-h-screen">
      <div className="border-b border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-6 py-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-zinc-100">Topics</h1>
        {!isLoading && (
          <p className="text-sm text-gray-500 dark:text-zinc-500 mt-1">{tags.length} tags across all stories</p>
        )}
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <p className="text-sm text-gray-500 dark:text-zinc-500">Loading...</p>
        </div>
      ) : (
        <div className="p-6">
          <div className="flex flex-wrap gap-3">
            {tags.map(([tag, count]) => (
              <Link
                key={tag}
                href={`/topics/${encodeURIComponent(tag)}`}
                className="group flex items-center gap-2 rounded-md border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-4 py-2.5
                           hover:border-teal-400 hover:bg-teal-50 dark:hover:bg-teal-950 transition-colors"
              >
                <span className="text-sm font-medium text-gray-700 dark:text-zinc-300 group-hover:text-teal-700 dark:group-hover:text-teal-400">
                  #{tag}
                </span>
                <span className="text-xs text-gray-400 dark:text-zinc-600 group-hover:text-teal-500 dark:group-hover:text-teal-500">
                  {count} {count === 1 ? "story" : "stories"}
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
