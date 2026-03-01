"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { createPost } from "@/lib/api";
import { Plus, Trash2, AlertCircle, Loader2, ChevronDown, Check } from "lucide-react";

// Custom select — options panel is anchored to the same width as the trigger,
// so it never overflows the sidebar card.
function CategorySelect({ value, onChange, options }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function onDown(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  const selected = options.find((o) => o.value === value);

  return (
    <div ref={ref} className="relative w-full">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between gap-2 rounded-md border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-3 py-2 text-sm text-left focus:outline-none focus:ring-2 focus:ring-teal-500 transition-colors"
      >
        <span className={selected ? "text-gray-700 dark:text-zinc-300 truncate" : "text-gray-400 dark:text-zinc-600"}>
          {selected ? selected.label : "Select a category..."}
        </span>
        <ChevronDown size={14} className={`shrink-0 text-gray-400 dark:text-zinc-500 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="absolute left-0 right-0 top-full z-50 mt-1 max-h-60 overflow-y-auto rounded-md border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 shadow-lg">
          {options.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => { onChange(opt.value); setOpen(false); }}
              className={`flex w-full items-center justify-between px-3 py-2 text-left text-sm transition-colors
                ${opt.value === value
                  ? "bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-400"
                  : "text-gray-700 dark:text-zinc-300 hover:bg-gray-50 dark:hover:bg-zinc-700"}`}
            >
              {opt.label}
              {opt.value === value && <Check size={13} className="shrink-0 text-teal-600 dark:text-teal-400" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

const CATEGORIES = [
  { label: "Housing Justice",  value: "HOUSING_JUSTICE" },
  { label: "Climate Action",   value: "CLIMATE_ACTION" },
  { label: "Digital Rights",   value: "DIGITAL_RIGHTS" },
  { label: "Public Health",    value: "PUBLIC_HEALTH" },
  { label: "Labor Rights",     value: "LABOR_RIGHTS" },
  { label: "Education Access", value: "EDUCATION_ACCESS" },
  { label: "Infrastructure",   value: "INFRASTRUCTURE" },
  { label: "Civic Sense",      value: "CIVIC_SENSE" },
];

function calcReadTime(text) {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export default function CreatePostClient() {
  const router = useRouter();
  const { user, isLoading } = useAuth();
  const titleRef = useRef(null);

  const [title, setTitle]       = useState("");
  const [summary, setSummary]   = useState("");
  const [body, setBody]         = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [tagInput, setTagInput] = useState("");
  const [tags, setTags]         = useState([]);
  const [evidenceLinks, setEvidenceLinks] = useState([{ label: "", url: "" }]);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError]           = useState("");

  useEffect(() => {
    if (titleRef.current) {
      titleRef.current.style.height = "auto";
      titleRef.current.style.height = titleRef.current.scrollHeight + "px";
    }
  }, [title]);

  useEffect(() => {
    if (!isLoading && !user) {
      router.replace("/");
    }
  }, [isLoading, user, router]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 size={28} className="animate-spin text-teal-600" />
      </div>
    );
  }

  if (!user) return null;

  function addTag(raw) {
    const cleaned = raw.toLowerCase().replace(/[^a-z0-9-]/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
    if (cleaned && !tags.includes(cleaned) && tags.length < 4) {
      setTags((prev) => [...prev, cleaned]);
    }
    setTagInput("");
  }

  function onTagKeyDown(e) {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addTag(tagInput);
    } else if (e.key === "Backspace" && tagInput === "" && tags.length > 0) {
      setTags((prev) => prev.slice(0, -1));
    }
  }

  function removeTag(tag) {
    setTags((prev) => prev.filter((t) => t !== tag));
  }

  function updateEvidence(idx, field, value) {
    setEvidenceLinks((prev) =>
      prev.map((link, i) => (i === idx ? { ...link, [field]: value } : link))
    );
  }

  function addEvidence() {
    setEvidenceLinks((prev) => [...prev, { label: "", url: "" }]);
  }

  function removeEvidence(idx) {
    setEvidenceLinks((prev) => prev.filter((_, i) => i !== idx));
  }

  async function handlePublish() {
    setError("");
    if (!title.trim())    return setError("Title is required.");
    if (!summary.trim())  return setError("Summary is required.");
    if (!body.trim())     return setError("Body is required.");
    if (!category)        return setError("Please select a category.");
    if (!location.trim()) return setError("Location is required.");

    const paragraphs = body.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
    if (paragraphs.length === 0) return setError("Body needs at least one paragraph.");

    const validLinks = evidenceLinks.filter((l) => l.label.trim() && l.url.trim());
    const payload = {
      title: title.trim(),
      summary: summary.trim(),
      body: paragraphs,
      category,
      location: location.trim(),
      readTimeMinutes: calcReadTime(body),
      tags,
      ...(validLinks.length > 0 ? { evidenceLinks: validLinks } : {}),
    };

    try {
      setSubmitting(true);
      const result = await createPost(payload);
      router.push(`/issues/${result.slug ?? result.data?.slug}`);
    } catch (err) {
      setError(err.message ?? "Failed to publish. Try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const readTime = calcReadTime(body || " ");

  const fieldCls =
    "w-full rounded-md border border-gray-200 dark:border-zinc-700 " +
    "bg-gray-50 dark:bg-zinc-800 px-3 py-2 text-sm " +
    "text-gray-700 dark:text-zinc-300 " +
    "placeholder:text-gray-400 dark:placeholder:text-zinc-600 " +
    "focus:outline-none focus:ring-2 focus:ring-teal-500";

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-zinc-900">

      {/* Top action bar */}
      <div className="sticky top-14 z-20 bg-white dark:bg-zinc-900 border-b border-gray-200 dark:border-zinc-800 px-4 py-2 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-gray-500 dark:text-zinc-400">New Post</span>
          <span className="text-xs text-gray-400 dark:text-zinc-600">~{readTime} min read</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => router.back()}
            className="px-3 py-1.5 text-sm text-gray-600 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-zinc-100 transition-colors"
          >
            Discard
          </button>
          <button
            onClick={handlePublish}
            disabled={submitting}
            className="flex items-center gap-2 rounded-md bg-teal-600 px-4 py-1.5 text-sm font-semibold
                       text-white hover:bg-teal-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {submitting && <Loader2 size={14} className="animate-spin" />}
            {submitting ? "Publishing..." : "Publish"}
          </button>
        </div>
      </div>

      {/* Main layout */}
      <div className="mx-auto max-w-[1200px] px-4 py-6 flex flex-col lg:flex-row gap-6 lg:items-start">

        {/* ── Editor area ────────────────────────────────────────────────── */}
        <div className="min-w-0 flex-1">
          <div className="cp-card overflow-hidden">
            <div className="h-2 bg-teal-600" />

            <div className="p-6 lg:p-10 space-y-6">

              {/* Title */}
              <textarea
                ref={titleRef}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="New post title here..."
                rows={1}
                className="w-full resize-none overflow-hidden border-none bg-transparent text-3xl lg:text-4xl
                           font-bold text-gray-900 dark:text-zinc-100
                           placeholder:text-gray-300 dark:placeholder:text-zinc-700
                           focus:outline-none leading-tight"
              />

              {/* Tags */}
              <div className="flex flex-wrap items-center gap-1.5 border-b border-gray-100 dark:border-zinc-700 pb-4">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 rounded bg-teal-50 dark:bg-teal-950 px-2 py-0.5 text-sm text-teal-700 dark:text-teal-400"
                  >
                    #{tag}
                    <button
                      onClick={() => removeTag(tag)}
                      className="ml-0.5 text-teal-400 dark:text-teal-600 hover:text-teal-700 dark:hover:text-teal-300 transition-colors"
                    >
                      ×
                    </button>
                  </span>
                ))}
                {tags.length < 4 && (
                  <input
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={onTagKeyDown}
                    onBlur={() => tagInput.trim() && addTag(tagInput)}
                    placeholder={tags.length === 0 ? "Add up to 4 tags (press Enter or comma)" : "Add another tag..."}
                    className="flex-1 min-w-[180px] bg-transparent text-sm text-gray-700 dark:text-zinc-300 placeholder:text-gray-400 dark:placeholder:text-zinc-600 focus:outline-none"
                  />
                )}
              </div>

              {/* Summary */}
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-gray-400 dark:text-zinc-500">
                  Summary <span className="text-red-400">*</span>
                </label>
                <textarea
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="One or two sentences that capture the key issue..."
                  rows={3}
                  className={fieldCls + " resize-none"}
                />
              </div>

              {/* Body */}
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-gray-400 dark:text-zinc-500">
                  Body <span className="text-red-400">*</span>
                </label>
                <p className="mb-2 text-xs text-gray-400 dark:text-zinc-600">
                  Separate paragraphs with a blank line. Each paragraph becomes its own block.
                </p>
                <textarea
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  placeholder="Write your first paragraph here..."
                  rows={14}
                  className={fieldCls + " resize-y leading-relaxed font-mono"}
                />
              </div>

              {/* Evidence links */}
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-gray-400 dark:text-zinc-500">
                  Evidence Links{" "}
                  <span className="text-gray-300 dark:text-zinc-700">(optional)</span>
                </label>
                <div className="space-y-2">
                  {evidenceLinks.map((link, idx) => (
                    <div key={idx} className="flex flex-col sm:flex-row gap-2 sm:items-start">
                      <input
                        value={link.label}
                        onChange={(e) => updateEvidence(idx, "label", e.target.value)}
                        placeholder="Label (e.g. City report PDF)"
                        className="w-full sm:w-2/5 rounded-md border border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-800 px-3 py-2 text-sm text-gray-700 dark:text-zinc-300 placeholder:text-gray-400 dark:placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-teal-500"
                      />
                      <input
                        value={link.url}
                        onChange={(e) => updateEvidence(idx, "url", e.target.value)}
                        placeholder="https://..."
                        type="url"
                        className="flex-1 rounded-md border border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-800 px-3 py-2 text-sm text-gray-700 dark:text-zinc-300 placeholder:text-gray-400 dark:placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-teal-500"
                      />
                      {evidenceLinks.length > 1 && (
                        <button
                          onClick={() => removeEvidence(idx)}
                          className="self-start sm:mt-2 text-gray-400 dark:text-zinc-600 hover:text-red-500 dark:hover:text-red-400 transition-colors shrink-0"
                          aria-label="Remove link"
                        >
                          <Trash2 size={15} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
                <button
                  onClick={addEvidence}
                  className="mt-2 flex items-center gap-1 text-xs text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300 transition-colors"
                >
                  <Plus size={13} /> Add another source
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ── Settings sidebar ──────────────────────────────────────────── */}
        <aside className="w-full lg:w-72 lg:shrink-0 space-y-4">

          {error && (
            <div className="flex items-start gap-2 rounded-md border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/50 px-4 py-3 text-sm text-red-700 dark:text-red-400">
              <AlertCircle size={16} className="mt-0.5 shrink-0" />
              {error}
            </div>
          )}

          <div className="cp-card p-4 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-zinc-500">Publishing</h3>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-zinc-300">
                Category <span className="text-red-400">*</span>
              </label>
              <CategorySelect
                value={category}
                onChange={setCategory}
                options={CATEGORIES}
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-zinc-300">
                Location <span className="text-red-400">*</span>
              </label>
              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Chicago, IL"
                className="w-full rounded-md border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-3 py-2 text-sm text-gray-700 dark:text-zinc-300 placeholder:text-gray-400 dark:placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>
          </div>

          <div className="cp-card p-4">
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-zinc-500">Writing Tips</h3>
            <ul className="space-y-1.5 text-xs text-gray-500 dark:text-zinc-500">
              <li>• Start with the most impactful fact.</li>
              <li>• Blank lines between paragraphs create new blocks.</li>
              <li>• Add evidence links to boost credibility.</li>
              <li>• Keep tags short and lowercase (hyphens ok).</li>
              <li>• Summary shows in search results and cards.</li>
            </ul>
          </div>

          <button
            onClick={handlePublish}
            disabled={submitting}
            className="w-full flex items-center justify-center gap-2 rounded-md bg-teal-600 px-4 py-2.5
                       text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-50
                       disabled:cursor-not-allowed transition-colors"
          >
            {submitting && <Loader2 size={14} className="animate-spin" />}
            {submitting ? "Publishing..." : "Publish Post"}
          </button>

          <button
            onClick={() => router.back()}
            className="w-full rounded-md border border-gray-200 dark:border-zinc-700 px-4 py-2 text-sm
                       text-gray-600 dark:text-zinc-400 hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors"
          >
            Discard
          </button>
        </aside>
      </div>
    </div>
  );
}
