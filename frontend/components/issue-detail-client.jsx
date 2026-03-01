"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Clock } from "lucide-react";
import { formatDate } from "@/lib/formatters";
import { fetchCampaigns, fetchPostBySlug, fetchPosts } from "@/lib/api";
import ReactionRail from "@/components/reaction-rail";
import AuthorSidebar from "@/components/author-sidebar";
import AuthorAvatar from "@/components/author-avatar";
import CampaignWidget from "@/components/campaign-widget";

export default function IssueDetailClient({ slug }) {
  const postQuery = useQuery({
    queryKey: ["post", slug],
    queryFn: () => fetchPostBySlug(slug),
  });

  const postsQuery = useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
  });

  const campaignsQuery = useQuery({
    queryKey: ["campaigns"],
    queryFn: fetchCampaigns,
  });

  const relatedPosts = useMemo(() => {
    const post = postQuery.data;
    if (!post || !postsQuery.data) {
      return [];
    }
    return postsQuery.data
      .filter((item) => item.slug !== post.slug && item.category === post.category)
      .slice(0, 3);
  }, [postQuery.data, postsQuery.data]);

  if (postQuery.isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-zinc-900">
        <p className="text-sm text-gray-500 dark:text-zinc-400">Loading issue...</p>
      </div>
    );
  }

  if (postQuery.isError || !postQuery.data) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-zinc-900">
        <div className="text-center space-y-3">
          <p className="text-lg font-semibold text-gray-900 dark:text-zinc-100">Issue not found</p>
          <p className="text-sm text-gray-500 dark:text-zinc-400">The story could not be loaded.</p>
          <Link
            href="/"
            className="inline-block rounded-md bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700 transition-colors"
          >
            Back to Feed
          </Link>
        </div>
      </div>
    );
  }

  const post = postQuery.data;
  const categorySlug = post.category.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="flex border-x border-gray-200 dark:border-zinc-800 min-h-screen">
      <ReactionRail metrics={post.metrics} />

      <article className="min-w-0 flex-1 bg-white dark:bg-zinc-900">
        {/* Color banner */}
        <div className="h-32 bg-teal-600" />

        <div className="px-6 py-8 lg:px-10 max-w-2xl">
          {/* Breadcrumb */}
          <p className="text-xs text-gray-500 dark:text-zinc-500 mb-4">
            <Link
              href={`/categories/${categorySlug}`}
              className="text-teal-700 dark:text-teal-400 hover:underline font-medium"
            >
              {post.category}
            </Link>
            {post.location && (
              <>
                <span className="mx-1.5">·</span>
                <span>{post.location}</span>
              </>
            )}
          </p>

          {/* Title */}
          <h1 className="text-3xl font-bold leading-tight text-gray-900 dark:text-zinc-100 sm:text-4xl">
            {post.title}
          </h1>

          {/* Author row */}
          <div className="mt-5 flex items-center gap-3">
            <AuthorAvatar name={post.author.name} size="md" />
            <div>
              <p className="text-sm font-semibold text-gray-900 dark:text-zinc-100">{post.author.name}</p>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-gray-500 dark:text-zinc-500">
                <span>{post.author.role}</span>
                <span>·</span>
                <span>{formatDate(post.publishedAt)}</span>
                <span>·</span>
                <span className="flex items-center gap-1">
                  <Clock size={11} />
                  {post.readTimeMinutes} min read
                </span>
              </div>
            </div>
          </div>

          {/* Tags */}
          <div className="mt-4 flex flex-wrap gap-1">
            {post.tags.map((tag) => (
              <Link
                key={tag}
                href={`/topics/${encodeURIComponent(tag)}`}
                className="cp-tag"
              >
                #{tag}
              </Link>
            ))}
          </div>

          {/* Summary */}
          <blockquote className="mt-6 border-l-4 border-teal-500 pl-4 text-base italic text-gray-600 dark:text-zinc-400 leading-relaxed">
            {post.summary}
          </blockquote>

          {/* Body */}
          <div className="mt-6 cp-prose space-y-4">
            {post.body.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          {/* Evidence sources */}
          {post.evidenceLinks?.length > 0 && (
            <div className="mt-8 cp-card p-5">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-500 dark:text-zinc-500">
                Evidence and Sources
              </h2>
              <ul className="mt-3 space-y-2">
                {post.evidenceLinks.map((link) => (
                  <li key={link.url}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-teal-700 dark:text-teal-400 underline decoration-teal-300 dark:decoration-teal-700 underline-offset-2 hover:text-teal-600 dark:hover:text-teal-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Mobile-only campaigns */}
          {campaignsQuery.data?.length > 0 && (
            <div className="mt-8 lg:hidden">
              <CampaignWidget campaigns={campaignsQuery.data} />
            </div>
          )}

          {/* Comments */}
          <section id="comments" className="mt-8 pb-12">
            <h2 className="text-lg font-bold text-gray-900 dark:text-zinc-100 mb-4">
              Community Notes ({post.comments?.length ?? 0})
            </h2>
            <div className="space-y-3">
              {(post.comments ?? []).map((comment) => (
                <div key={comment.id} className="cp-card p-4">
                  <div className="flex items-center justify-between text-xs text-gray-500 dark:text-zinc-500 mb-2">
                    <span className="font-semibold text-gray-700 dark:text-zinc-300">{comment.author}</span>
                    <span>{comment.upvotes} upvotes</span>
                  </div>
                  <p className="text-sm text-gray-700 dark:text-zinc-300">{comment.content}</p>
                </div>
              ))}
              {(post.comments?.length ?? 0) === 0 && (
                <p className="text-sm text-gray-500 dark:text-zinc-500">No comments yet. Be the first to share your thoughts.</p>
              )}
            </div>
          </section>
        </div>
      </article>

      <AuthorSidebar
        author={post.author}
        relatedPosts={relatedPosts}
        category={post.category}
      />
    </div>
  );
}
