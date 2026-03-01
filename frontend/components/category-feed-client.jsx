"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchPosts } from "@/lib/api";
import StoryCard from "@/components/story-card";

function slugToLabel(slug) {
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export default function CategoryFeedClient({ categorySlug }) {
  const label = slugToLabel(categorySlug);

  const { data: posts, isLoading } = useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
  });

  const filtered = posts?.filter((p) => p.category === label) ?? [];

  if (isLoading) {
    return (
      <div className="border-x border-gray-200 dark:border-zinc-800 min-h-screen flex items-center justify-center">
        <p className="text-sm text-gray-500 dark:text-zinc-500">Loading...</p>
      </div>
    );
  }

  return (
    <div className="border-x border-gray-200 dark:border-zinc-800 min-h-screen">
      <div className="border-b border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-6 py-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-zinc-100">{label}</h1>
        <p className="text-sm text-gray-500 dark:text-zinc-500 mt-1">{filtered.length} {filtered.length === 1 ? "story" : "stories"}</p>
      </div>

      <div className="divide-y divide-gray-200 dark:divide-zinc-800">
        {filtered.map((post) => (
          <StoryCard key={post.id} post={post} />
        ))}
        {filtered.length === 0 && (
          <p className="p-6 text-sm text-gray-500 dark:text-zinc-500">No stories found in {label}.</p>
        )}
      </div>
    </div>
  );
}
