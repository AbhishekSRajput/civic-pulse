import Link from "next/link";
import AuthorAvatar from "@/components/author-avatar";
import { formatDate } from "@/lib/formatters";

export default function AuthorSidebar({ author, relatedPosts, category }) {
  const categorySlug = category.toLowerCase().replace(/\s+/g, "-");

  return (
    <aside className="hidden lg:block w-[316px] shrink-0 py-6 pl-4 space-y-4">
      {/* Author card */}
      <div className="cp-card p-5">
        <div className="flex items-center gap-3 mb-4">
          <AuthorAvatar name={author.name} size="lg" />
          <div>
            <p className="font-bold text-gray-900 dark:text-zinc-100">{author.name}</p>
            <p className="text-sm text-gray-500 dark:text-zinc-500">{author.role}</p>
          </div>
        </div>
        <p className="text-sm text-gray-600 dark:text-zinc-400 leading-relaxed">
          Covering{" "}
          <Link href={`/categories/${categorySlug}`} className="text-teal-700 dark:text-teal-400 hover:underline">
            {category}
          </Link>{" "}
          issues with evidence-backed civic reporting.
        </p>
        <button className="mt-4 w-full rounded-md bg-teal-600 py-2 text-sm font-semibold text-white hover:bg-teal-700 transition-colors">
          Follow
        </button>
      </div>

      {/* More from category */}
      {relatedPosts.length > 0 && (
        <div className="cp-card p-4">
          <h3 className="mb-3 text-sm font-bold text-gray-900 dark:text-zinc-100">
            More from {category}
          </h3>
          <div className="space-y-4">
            {relatedPosts.map((p) => (
              <Link
                key={p.id}
                href={`/issues/${p.slug}`}
                className="block group"
              >
                <p className="text-sm font-medium text-gray-900 dark:text-zinc-100 group-hover:text-teal-600 dark:group-hover:text-teal-400 leading-snug transition-colors">
                  {p.title}
                </p>
                <p className="mt-0.5 text-xs text-gray-400 dark:text-zinc-600">{formatDate(p.publishedAt)}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
}
