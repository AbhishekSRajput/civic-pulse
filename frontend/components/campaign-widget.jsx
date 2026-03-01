import { formatNumber } from "@/lib/formatters";

function CampaignProgress({ value, goal }) {
  const pct = Math.min(100, Math.round((value / goal) * 100));
  return (
    <div className="mt-2">
      <div className="h-1.5 overflow-hidden rounded-full bg-gray-100 dark:bg-zinc-700">
        <div
          className="h-full rounded-full bg-teal-500 transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="mt-1 flex justify-between text-xs text-gray-500 dark:text-zinc-500">
        <span>{formatNumber(value)} pledges</span>
        <span>{pct}%</span>
      </div>
    </div>
  );
}

export default function CampaignWidget({ campaigns }) {
  return (
    <div className="cp-card p-4">
      <h3 className="mb-3 text-base font-bold text-gray-900 dark:text-zinc-100">Active Campaigns</h3>
      <div className="space-y-5">
        {campaigns.map((c) => (
          <div key={c.id}>
            <p className="text-xs font-semibold uppercase tracking-wide text-teal-700 dark:text-teal-400">
              {c.category}
            </p>
            <p className="mt-0.5 text-sm font-semibold text-gray-900 dark:text-zinc-100">{c.title}</p>
            <p className="text-xs text-gray-500 dark:text-zinc-500">{c.city}</p>
            <p className="mt-1 text-xs text-gray-500 dark:text-zinc-500">{c.status}</p>
            <CampaignProgress value={c.pledges} goal={c.goal} />
          </div>
        ))}
      </div>
    </div>
  );
}
