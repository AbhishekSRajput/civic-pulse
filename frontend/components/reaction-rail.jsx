import { Heart, MessageCircle, Share2, Bookmark } from "lucide-react";
import { formatNumber } from "@/lib/formatters";

export default function ReactionRail({ metrics }) {
  return (
    <aside className="hidden lg:flex w-16 shrink-0 flex-col items-center gap-3 pt-10">
      <button className="cp-reaction group" title="Support this issue">
        <Heart size={22} />
        <span className="text-xs">{formatNumber(metrics.supports)}</span>
      </button>

      <button className="cp-reaction" title="Comments">
        <MessageCircle size={22} />
        <span className="text-xs">{metrics.comments}</span>
      </button>

      <button className="cp-reaction" title="Shares">
        <Share2 size={22} />
        <span className="text-xs">{metrics.shares}</span>
      </button>

      <div className="my-1 h-px w-8 bg-gray-200 dark:bg-zinc-700" />

      <button className="cp-reaction" title="Save to reading list">
        <Bookmark size={22} />
      </button>
    </aside>
  );
}
