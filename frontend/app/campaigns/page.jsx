"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchCampaigns } from "@/lib/api";
import { formatNumber } from "@/lib/formatters";

const STATUS_COLOR = {
  "Collecting Signatures": "bg-amber-100 text-amber-700",
  "Community Voting":      "bg-blue-100 text-blue-700",
  "Volunteer Onboarding":  "bg-purple-100 text-purple-700",
  "Active":                "bg-teal-100 text-teal-700",
  "Completed":             "bg-green-100 text-green-700",
  "Cancelled":             "bg-gray-100 text-gray-500",
};

export default function CampaignsPage() {
  const { data: campaigns, isLoading } = useQuery({
    queryKey: ["campaigns"],
    queryFn: fetchCampaigns,
  });

  return (
    <div className="border-x border-gray-200 dark:border-zinc-800 min-h-screen">
      <div className="border-b border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-6 py-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-zinc-100">Campaigns</h1>
        {!isLoading && (
          <p className="text-sm text-gray-500 dark:text-zinc-500 mt-1">
            {campaigns?.length ?? 0} active campaigns
          </p>
        )}
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <p className="text-sm text-gray-500 dark:text-zinc-500">Loading...</p>
        </div>
      ) : (
        <div className="divide-y divide-gray-200 dark:divide-zinc-800">
          {(campaigns ?? []).map((c) => {
            const progress = Math.min(100, Math.round((c.pledges / c.goal) * 100));
            const statusClass = STATUS_COLOR[c.status] ?? "bg-gray-100 text-gray-500";
            return (
              <div key={c.id} className="bg-white dark:bg-zinc-900 p-6 hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="text-xs font-semibold uppercase tracking-wide text-teal-700 dark:text-teal-400">
                        {c.category}
                      </span>
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${statusClass}`}>
                        {c.status}
                      </span>
                    </div>
                    <h2 className="text-lg font-bold text-gray-900 dark:text-zinc-100">{c.title}</h2>
                    <p className="text-sm text-gray-500 dark:text-zinc-500 mt-0.5">{c.city}</p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-2xl font-bold text-gray-900 dark:text-zinc-100">{progress}%</p>
                    <p className="text-xs text-gray-500 dark:text-zinc-500">of goal</p>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="flex justify-between text-xs text-gray-500 dark:text-zinc-500 mb-1.5">
                    <span>{formatNumber(c.pledges)} pledges</span>
                    <span>Goal: {formatNumber(c.goal)}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-gray-100 dark:bg-zinc-700">
                    <div
                      className="h-full rounded-full bg-teal-500 transition-all"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
