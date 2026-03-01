"use client";

import Link from "next/link";
import { Heart, MessageCircle, Clock, Bookmark } from "lucide-react";
import { useState, useEffect } from "react";
import AuthorAvatar from "@/components/author-avatar";
import { formatDate, formatNumber } from "@/lib/formatters";

function getBookmarks() {
  try {
    return new Set(JSON.parse(localStorage.getItem("cp_bookmarks") ?? "[]"));
  } catch {
    return new Set();
  }
}

function saveBookmarks(set) {
  localStorage.setItem("cp_bookmarks", JSON.stringify([...set]));
}

export default function StoryCard({ post }) {
  const [bookmarked, setBookmarked] = useState(false);

  useEffect(() => {
    setBookmarked(getBookmarks().has(post.slug));
  }, [post.slug]);

  function toggleBookmark(e) {
    e.preventDefault();
    const bm = getBookmarks();
    if (bm.has(post.slug)) {
      bm.delete(post.slug);
    } else {
      bm.add(post.slug);
    }
    saveBookmarks(bm);
    setBookmarked(bm.has(post.slug));
  }

  return (
    <article className="cp-card cp-card-hover p-5">
      {/* Author row */}
      <div className="flex items-center gap-2">
        <AuthorAvatar name={post.author.name} size="sm" />
        <p className="text-xs text-gray-500 dark:text-zinc-500">
          <span className="font-medium text-gray-700 dark:text-zinc-300">{post.author.name}</span>
          <span className="mx-1">·</span>
          {formatDate(post.publishedAt)}
        </p>
      </div>

      {/* Title + tags + footer — indented past avatar */}
      <div className="ml-8 mt-2">
        <Link href={`/issues/${post.slug}`}>
          <h2 className="text-xl font-bold leading-snug text-gray-900 dark:text-zinc-100 hover:text-teal-600 dark:hover:text-teal-400 transition-colors">
            {post.title}
          </h2>
        </Link>

        {/* Tags */}
        <div className="mt-2 flex flex-wrap gap-1">
          {post.tags.map((tag) => (
            <Link key={tag} href={`/topics/${encodeURIComponent(tag)}`} className="cp-tag">
              #{tag}
            </Link>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-4 text-gray-500 dark:text-zinc-500">
            <button className="flex items-center gap-1.5 text-sm hover:text-rose-500 dark:hover:text-rose-400 transition-colors">
              <Heart size={16} />
              <span className="text-xs">{formatNumber(post.metrics.supports)} reactions</span>
            </button>
            <Link
              href={`/issues/${post.slug}#comments`}
              className="flex items-center gap-1.5 text-sm hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
            >
              <MessageCircle size={16} />
              <span className="text-xs">{post.metrics.comments} comments</span>
            </Link>
          </div>

          <div className="flex items-center gap-3 text-gray-400 dark:text-zinc-600">
            <span className="flex items-center gap-1 text-xs">
              <Clock size={13} />
              {post.readTimeMinutes} min read
            </span>
            <button
              onClick={toggleBookmark}
              className={`p-1 transition-colors ${bookmarked ? "text-teal-600 dark:text-teal-400" : "hover:text-teal-600 dark:hover:text-teal-400"}`}
              aria-label={bookmarked ? "Remove bookmark" : "Bookmark story"}
            >
              <Bookmark size={16} fill={bookmarked ? "currentColor" : "none"} />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
