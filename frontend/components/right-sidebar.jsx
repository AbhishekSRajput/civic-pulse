import Link from "next/link";
import CampaignWidget from "@/components/campaign-widget";
import { formatNumber } from "@/lib/formatters";

export default function RightSidebar({ topTags, campaigns, stats }) {
  return (
    <aside className="hidden xl:block w-[316px] shrink-0 py-6 pl-4 space-y-4">
      {/* Trending tags */}
      <div className="cp-card p-4">
        <h3 className="mb-3 text-base font-bold text-gray-900 dark:text-zinc-100">Trending Tags</h3>
        <div className="space-y-0.5">
          {topTags.map(([tag, count]) => (
            <Link
              key={tag}
              href={`/topics/${encodeURIComponent(tag)}`}
              className="flex items-center justify-between rounded px-2 py-1.5 hover:bg-gray-50 dark:hover:bg-zinc-700 group transition-colors"
            >
              <span className="text-sm text-gray-700 dark:text-zinc-300 group-hover:text-teal-600 dark:group-hover:text-teal-400"># {tag}</span>
              <span className="text-xs text-gray-400 dark:text-zinc-600">{count} {count === 1 ? "story" : "stories"}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Campaigns */}
      {(campaigns ?? []).length > 0 && (
        <CampaignWidget campaigns={campaigns} />
      )}

      {/* Community stats */}
      {stats && (
        <div className="cp-card p-4">
          <h3 className="mb-3 text-base font-bold text-gray-900 dark:text-zinc-100">Community</h3>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-md bg-gray-50 dark:bg-zinc-700 p-3 text-center">
              <p className="text-lg font-bold text-gray-900 dark:text-zinc-100">{formatNumber(stats.storiesPublished)}</p>
              <p className="text-xs text-gray-500 dark:text-zinc-400">Stories</p>
            </div>
            <div className="rounded-md bg-teal-50 dark:bg-teal-950 p-3 text-center">
              <p className="text-lg font-bold text-teal-700 dark:text-teal-400">{formatNumber(stats.actionsStarted)}</p>
              <p className="text-xs text-gray-500 dark:text-zinc-400">Actions</p>
            </div>
            <div className="rounded-md bg-gray-50 dark:bg-zinc-700 p-3 text-center">
              <p className="text-lg font-bold text-gray-900 dark:text-zinc-100">{formatNumber(stats.verifiedSources)}</p>
              <p className="text-xs text-gray-500 dark:text-zinc-400">Sources</p>
            </div>
            <div className="rounded-md bg-gray-50 dark:bg-zinc-700 p-3 text-center">
              <p className="text-lg font-bold text-gray-900 dark:text-zinc-100">{formatNumber(stats.monthlyReaders)}</p>
              <p className="text-xs text-gray-500 dark:text-zinc-400">Readers/mo</p>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
