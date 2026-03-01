import Link from "next/link";

export default function NotFound() {
  return (
    <div className="bg-shell flex min-h-screen items-center justify-center p-4">
      <div className="glass-panel max-w-lg space-y-3 p-8 text-center">
        <p className="text-lg font-semibold text-slate-900">Issue page not found</p>
        <p className="text-sm text-slate-600">
          This URL does not map to a published issue in the current dataset.
        </p>
        <Link
          href="/"
          className="inline-block rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
